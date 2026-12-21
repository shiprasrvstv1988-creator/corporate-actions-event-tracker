const form = document.getElementById("event-form");
const result = document.getElementById("result");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const eventData = {
    event_id: document.getElementById("event_id").value,
    event_type: document.getElementById("event_type").value,
    isin: document.getElementById("isin").value,
    announcement_date: document.getElementById("announcement_date").value,
    source: document.getElementById("source").value,
    event_status: document.getElementById("event_status").value,
    ex_date: document.getElementById("ex_date").value || null,
    record_date: document.getElementById("record_date").value || null,
    payment_date: document.getElementById("payment_date").value || null,
    dividend_amount: document.getElementById("dividend_amount").value || null,
    currency: document.getElementById("currency").value || null,
    total_holding: document.getElementById("total_holding").value || null,
    holding_date: document.getElementById("holding_date").value || null,
    holding_source: document.getElementById("holding_source").value || null,
  };

  try {
    const response = await fetch("/api/cash-dividend-events", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(eventData),
    });

    const data = await response.json();

    if (response.ok) {
      result.innerHTML = `
          <h3>Event created successfully</h3>
          <p><strong>Event ID:</strong> ${data.event_id}</p>
          <p><strong>Security:</strong> ${data.security_name}</p>
          <p><strong>ISIN:</strong> ${data.isin}</p>
          <p><strong>Event Status:</strong> ${data.event_status}</p>
          <p><strong>Processing Status:</strong> ${data.processing_status}</p>
          <p><strong>Payment Date:</strong> ${
            data.payment_date || "Not provided"
          }</p>
          <p><strong>Dividend:</strong> ${
            data.dividend_amount
              ? `${data.dividend_amount} ${data.currency || ""}`
              : "Not provided"
          }</p>
        `;
    } else {
      result.textContent = data.message;
    }
  } catch (error) {
    result.textContent = "Could not connect to the API.";
    console.error(error);
  }
});
