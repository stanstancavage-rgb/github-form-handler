function doPost(e) {
  try {
    // Parse the incoming form data
    const data = e.parameter;
    
    // Email configuration
    const recipient = "stan.stancavage@verizon.net"; // Replace with your email
    const subject = "New Form Submission from " + (data.fname || "GitHub Website");
    
    // Build the email body from form fields
    const body = "You have received a new message:\n\n" +
               "Name: " + (data.fname || "N/A") + "\n" +
               "Email: " + (data.email || "N/A") + "\n" +
               "Phone: " + (data.phone || "N/A") + "\n" +
               "Message:\n" + (data.message || "N/A");

    // Send the email
    if (data.carbonCopy === 'yes') {
      MailApp.sendEmail({
        to: recipient,
        cc: data.email || "",
        bcc: "stan.stancavage@gmail.com",
        replyTo: data.email || recipient,
        subject: subject,
        body: body
      });
    } else {
      MailApp.sendEmail({
        to: recipient,
        bcc: "stan.stancavage@gmail.com",
        replyTo: data.email || recipient,
        subject: subject,
        body: body
      });
    }

    // Return a JSON response to your HTML page
    return ContentService
      .createTextOutput(JSON.stringify({ "result": "success" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ "result": "error", "error": error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
