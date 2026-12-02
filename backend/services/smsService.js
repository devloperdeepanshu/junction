import axios from "axios";

const DEFAULT_NOTIFY_EVENTS = new Set([
  "received",
  "out-for-delivery",
  "delivered",
]);

function getBrandName(brandId) {
  return brandId === "dosa-junction" ? "Dosa Junction" : "Chaap Junction";
}

function getTrackingUrl() {
  const baseUrl = (process.env.CLIENT_URL || "https://chaapjunction.in")
    .split(",")[0]
    .trim()
    .replace(/\/+$/, "");

  return `${baseUrl}/track-order`;
}

function getEnabledEvents() {
  const configured = process.env.SMS_NOTIFY_STATUSES;
  if (!configured) return DEFAULT_NOTIFY_EVENTS;

  return new Set(
    configured
      .split(",")
      .map((item) => item.trim().toLowerCase())
      .filter(Boolean)
  );
}

function normalizePhoneNumbers(rawPhone) {
  const cleaned = String(rawPhone || "").trim();
  const digitsOnly = cleaned.replace(/\D/g, "");

  if (cleaned.startsWith("+")) {
    const withoutPlus = digitsOnly;
    const tenDigit =
      withoutPlus.startsWith("91") && withoutPlus.length === 12
        ? withoutPlus.slice(2)
        : withoutPlus.slice(-10);

    return {
      e164: `+${withoutPlus}`,
      tenDigit,
      withCountryCode: withoutPlus,
    };
  }

  let national = digitsOnly;
  if (national.length === 11 && national.startsWith("0")) {
    national = national.slice(1);
  }
  if (national.length === 12 && national.startsWith("91")) {
    national = national.slice(2);
  }

  const defaultCountryCode = (process.env.SMS_DEFAULT_COUNTRY_CODE || "91").replace(/\D/g, "");

  return {
    e164: `+${defaultCountryCode}${national}`,
    tenDigit: national.slice(-10),
    withCountryCode: `${defaultCountryCode}${national}`,
  };
}

function maskPhone(phone) {
  const str = String(phone || "");
  if (str.length <= 4) return "****";
  return `${"*".repeat(str.length - 4)}${str.slice(-4)}`;
}

function buildSmsMessage(order, eventStatus) {
  const brand = getBrandName(order.brandId);
  const firstName = String(order.customer?.name || "Customer")
    .trim()
    .split(/\s+/)[0];
  const orderId = order.orderNumber;
  const amount = Math.round(Number(order.totalAmount || 0));
  const trackUrl = getTrackingUrl();

  switch (eventStatus) {
    case "received": {
      if (order.orderType === "dine-in") {
        const tableInfo = order.tableNumber ? ` (Table ${order.tableNumber})` : "";
        return `Hi ${firstName}, your ${brand} dine-in order #${orderId}${tableInfo} of Rs.${amount} is received! Your food will be prepared shortly. Track: ${trackUrl}`;
      }
      return `Hi ${firstName}, your ${brand} order #${orderId} of Rs.${amount} is received! We'll update you once it is out for delivery. Track: ${trackUrl}`;
    }

    case "accepted":
      return `Hi ${firstName}, great news! ${brand} has accepted your order #${orderId} and started preparing it. Track: ${trackUrl}`;

    case "preparing":
      return `Hi ${firstName}, your ${brand} order #${orderId} is being freshly prepared in the kitchen! Track: ${trackUrl}`;

    case "ready": {
      if (order.orderType === "dine-in") {
        return `Hi ${firstName}, your ${brand} order #${orderId} is ready and coming to your table shortly!`;
      }
      return `Hi ${firstName}, your ${brand} order #${orderId} is packed & ready for pickup by our delivery partner. Track: ${trackUrl}`;
    }

    case "out-for-delivery":
      return `Hi ${firstName}, your ${brand} order #${orderId} is out for delivery! Hot & fresh food is on the way. Track: ${trackUrl}`;

    case "delivered":
      return `Hi ${firstName}, your ${brand} order #${orderId} has been delivered! Enjoy your meal & thank you for ordering from ${brand}.`;

    case "completed":
      return `Hi ${firstName}, your ${brand} order #${orderId} is completed. Thank you for dining with us!`;

    case "rejected":
    case "cancelled":
      return `Hi ${firstName}, sorry — your ${brand} order #${orderId} was ${eventStatus}. Please contact the restaurant for details.`;

    default:
      return `Hi ${firstName}, update on your ${brand} order #${orderId}: status is now ${eventStatus}. Track: ${trackUrl}`;
  }
}

function detectProvider() {
  const explicit = String(process.env.SMS_PROVIDER || "").trim().toLowerCase();
  if (explicit) return explicit;

  if (process.env.FAST2SMS_API_KEY) return "fast2sms";
  if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) return "twilio";
  if (process.env.MSG91_AUTH_KEY && process.env.MSG91_TEMPLATE_ID) return "msg91";

  return "none";
}

async function sendViaFast2Sms(phoneInfo, message) {
  const apiKey = process.env.FAST2SMS_API_KEY;
  if (!apiKey) {
    throw new Error("FAST2SMS_API_KEY is missing.");
  }

  const route = process.env.FAST2SMS_ROUTE || "q";
  const payload = {
    route,
    message,
    language: "english",
    flash: 0,
    numbers: phoneInfo.tenDigit,
  };

  if (route === "dlt") {
    payload.sender_id = process.env.FAST2SMS_SENDER_ID || "";
  }

  const response = await axios.post(
    "https://www.fast2sms.com/dev/bulkV2",
    payload,
    {
      headers: {
        authorization: apiKey,
        "Content-Type": "application/json",
      },
      timeout: 10000,
    }
  );

  return response.data;
}

async function sendViaTwilio(phoneInfo, message) {
  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const from = process.env.TWILIO_PHONE_NUMBER;
  const messagingServiceSid = process.env.TWILIO_MESSAGING_SERVICE_SID;

  if (!accountSid || !authToken || (!from && !messagingServiceSid)) {
    throw new Error("Twilio credentials or sender number are missing.");
  }

  const params = new URLSearchParams({
    To: phoneInfo.e164,
    Body: message,
  });

  if (messagingServiceSid) {
    params.append("MessagingServiceSid", messagingServiceSid);
  } else {
    params.append("From", from);
  }

  const auth = Buffer.from(`${accountSid}:${authToken}`).toString("base64");

  const response = await axios.post(
    `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`,
    params.toString(),
    {
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      timeout: 10000,
    }
  );

  return response.data;
}

async function sendViaMsg91(phoneInfo, order, eventStatus) {
  const authKey = process.env.MSG91_AUTH_KEY;
  const templateId = process.env.MSG91_TEMPLATE_ID;

  if (!authKey || !templateId) {
    throw new Error("MSG91_AUTH_KEY or MSG91_TEMPLATE_ID is missing.");
  }

  const response = await axios.post(
    "https://control.msg91.com/api/v5/flow/",
    {
      template_id: templateId,
      short_url: "0",
      recipients: [
        {
          mobiles: phoneInfo.withCountryCode,
          name: String(order.customer?.name || "Customer").trim(),
          order_id: order.orderNumber,
          status: eventStatus,
          amount: String(Math.round(Number(order.totalAmount || 0))),
          brand: getBrandName(order.brandId),
          track_url: getTrackingUrl(),
        },
      ],
    },
    {
      headers: {
        authkey: authKey,
        "Content-Type": "application/json",
      },
      timeout: 10000,
    }
  );

  return response.data;
}

async function sendOrderStatusSms(order, eventStatus) {
  try {
    if (!order || !order.customer?.phone) return { skipped: true, reason: "no-phone" };

    const normalizedEvent = String(eventStatus || "").trim().toLowerCase();
    const enabledEvents = getEnabledEvents();

    if (!enabledEvents.has(normalizedEvent)) {
      return { skipped: true, reason: "event-disabled" };
    }

    const provider = detectProvider();
    const phoneInfo = normalizePhoneNumbers(order.customer.phone);
    const message = buildSmsMessage(order, normalizedEvent);

    if (provider === "disabled") {
      return { skipped: true, reason: "disabled" };
    }

    if (provider === "none") {
      console.info(
        `[SMS Preview | no provider configured] To ${maskPhone(phoneInfo.e164)} (#${order.orderNumber} - ${normalizedEvent}): ${message}`
      );
      return { skipped: true, reason: "no-provider" };
    }

    if (provider === "fast2sms") {
      await sendViaFast2Sms(phoneInfo, message);
    } else if (provider === "twilio") {
      await sendViaTwilio(phoneInfo, message);
    } else if (provider === "msg91") {
      await sendViaMsg91(phoneInfo, order, normalizedEvent);
    } else {
      console.warn(`[SMS] Unsupported SMS_PROVIDER "${provider}".`);
      return { skipped: true, reason: "unsupported-provider" };
    }

    console.info(
      `[SMS Sent via ${provider}] To ${maskPhone(phoneInfo.e164)} for #${order.orderNumber} (${normalizedEvent})`
    );

    return { sent: true, provider };
  } catch (error) {
    console.error(
      `[SMS Error] #${order?.orderNumber || "unknown"} (${eventStatus}):`,
      error?.response?.data || error.message
    );
    return { sent: false, error: error.message };
  }
}

export { sendOrderStatusSms, buildSmsMessage, normalizePhoneNumbers };
