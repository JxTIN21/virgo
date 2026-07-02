export async function sendWhatsAppNotification(order) {
  const accountSid = process.env.WHATSAPP_ACCOUNT_SID;
  const authToken = process.env.WHATSAPP_AUTH_TOKEN;
  const from = process.env.WHATSAPP_FROM;
  const to = `whatsapp:${order.shippingAddress.phone}`;

  if (!accountSid || !authToken || !from) {
    console.warn("WhatsApp credentials not configured. Skipping.");
    return;
  }

  const itemList = order.items
    .map((i) => `• ${i.name} x${i.quantity} — ₹${i.price * i.quantity}`)
    .join("\n");

  const message = `
🕯️ *Virgo — Order Confirmed!*

Hi ${order.shippingAddress.name},

Your order *${order.orderId}* has been placed successfully.

*Items:*
${itemList}

*Total Paid:* ₹${order.pricing.total}
*Shipping to:* ${order.shippingAddress.city}, ${order.shippingAddress.state} - ${order.shippingAddress.pincode}

We'll notify you once your order is dispatched. 🌿

— Team Virgo
`.trim();

  const url = `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`;

  const body = new URLSearchParams({
    From: from,
    To: to,
    Body: message,
  });

  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization:
        "Basic " +
        Buffer.from(`${accountSid}:${authToken}`).toString("base64"),
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: body.toString(),
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(`WhatsApp send failed: ${err.message}`);
  }

  return await response.json();
}