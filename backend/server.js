const express = require("express");
const { Pool } = require("pg");
require("dotenv").config();

const app = express();

const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

app.get("/", (req, res) => {
  res.json({
    message: "Corporate Actions Event Tracker API is running",
  });
});

app.get("/db-test", async (req, res) => {
  try {
    const result = await pool.query("SELECT current_database()");

    res.json({
      message: "Database connection successful",
      database: result.rows[0].current_database,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Database connection failed",
    });
  }
});

app.post("/api/cash-dividend-events", async (req, res) => {
  try {
    const {
      event_id,
      event_type,
      security_name,
      isin,
      announcement_date,
      source,
      event_status,
      ex_date,
      record_date,
      payment_date,
      dividend_amount,
      currency,
      total_holding,
      holding_date,
      holding_source,
    } = req.body;

    const requiredFields = {
      event_id,
      event_type,
      isin,
      announcement_date,
      source,
      event_status,
    };
    const missingFields = Object.entries(requiredFields)
      .filter(([key, value]) => !value)
      .map(([key]) => key);

    if (missingFields.length > 0) {
      return res.status(400).json({
        message: "Missing mandatory fields",
        fields: missingFields,
      });
    }

    if (event_type !== "CASH_DIVIDEND") {
      return res.status(400).json({
        message: "Invalid event_type",
      });
    }

    if (isin.length !== 12) {
      return res.status(400).json({
        message: "Invalid ISIN",
      });
    }

    if (currency && currency.length !== 3) {
      return res.status(400).json({
        message: "Invalid currency",
      });
    }

    if (isNaN(Date.parse(announcement_date))) {
      return res.status(400).json({
        message: "Invalid announcement_date",
      });
    }

    const keyDates = {
      ex_date,
      record_date,
      payment_date,
      holding_date,
    };

    for (const [field, value] of Object.entries(keyDates)) {
      if (value && isNaN(Date.parse(value))) {
        return res.status(400).json({
          message: `Invalid ${field}`,
        });
      }
    }

    if (dividend_amount !== null && dividend_amount !== undefined) {
      if (isNaN(dividend_amount) || Number(dividend_amount) < 0) {
        return res.status(400).json({
          message: "Invalid dividend_amount",
        });
      }
    }

    if (total_holding !== null && total_holding !== undefined) {
      if (isNaN(total_holding) || Number(total_holding) < 0) {
        return res.status(400).json({
          message: "Invalid total_holding",
        });
      }
    }

    const processingStatus =
      ex_date &&
      record_date &&
      payment_date &&
      dividend_amount &&
      currency &&
      total_holding &&
      holding_date &&
      holding_source
        ? "EVENT_CREATED"
        : "PENDING_INFORMATION";

    const result = await pool.query(
      `INSERT INTO cash_dividend_events (
        event_id,
        isin,
        event_type,
        announcement_date,
        ex_date,
        record_date,
        payment_date,
        dividend_amount,
        currency,
        event_status,
        total_holding,
        holding_date,
        holding_source,
        processing_status,
        source
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)
      RETURNING *`,
      [
        event_id,
        isin,
        event_type,
        announcement_date,
        ex_date,
        record_date,
        payment_date,
        dividend_amount,
        currency,
        event_status,
        total_holding,
        holding_date,
        holding_source,
        processingStatus,
        source,
      ]
    );

    const securityResult = await pool.query(
      `SELECT security_name
       FROM securities
       WHERE isin = $1`,
      [isin]
    );

    if (securityResult.rows.length === 0) {
      return res.status(400).json({
        message: "Security not found for provided ISIN",
      });
    }

    res.status(201).json({
      ...result.rows[0],
      security_name: securityResult.rows[0].security_name,
    });
  } catch (error) {
    console.error(error);

    if (error.code === "23505") {
      return res.status(409).json({
        message: "Event ID already exists",
      });
    }

    res.status(500).json({
      message: "Internal server error",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
