const CLINIC_EMAIL = "drsthephysiohub@gmail.com";

function doPost(request) {
  try {
    const fields = request.postData && request.postData.type === "application/json"
      ? JSON.parse(request.postData.contents)
      : (request.parameter || {});

    const name = String(fields.name || "").trim();
    const phone = String(fields.phone || "").trim();
    const email = String(fields.email || "").trim();
    const type = String(fields.type || "").trim();
    const message = String(fields.message || "").trim();

    if (!name || !phone || !type) {
      return jsonResponse({ ok: false, error: "Name, phone number, and consultation type are required" });
    }

    const subject = `New appointment request - ${name}`;
    const body =
      `Name: ${name}\n` +
      `Phone: ${phone}\n` +
      `Email: ${email || "Not provided"}\n` +
      `Consultation type: ${type}\n\n` +
      `How can we help:\n${message || "Not provided"}`;

    const emailOptions = {
      to: CLINIC_EMAIL,
      subject: subject,
      body: body
    };
    if (email) emailOptions.replyTo = email;
    MailApp.sendEmail(emailOptions);

    return jsonResponse({ ok: true });
  } catch (error) {
    return jsonResponse({ ok: false, error: String(error) });
  }
}

function doGet() {
  return jsonResponse({ ok: true, service: "The Physio Hub appointment form" });
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
