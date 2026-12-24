/**
 * The Green Escape — Alert Mail Service (Google Apps Script)
 *
 * Setup:
 * 1. Open https://script.google.com -> New project -> paste this file into Code.gs.
 * 2. Update ADMIN_EMAIL below.
 * 3. Deploy -> New deployment -> Web app (Execute as: Me, Who has access: Anyone).
 * 4. For receiving incoming alerts: Triggers -> Add Trigger -> checkIncomingAlertMails -> Time-driven (Every 5 minutes).
 */

const ADMIN_EMAIL = "your-admin-email@gmail.com"; // Owner/Admin email to receive alerts
const SHEET_ID = ""; // Paste your Google Sheet ID here (or leave empty if script is created inside a Google Sheet via Extensions -> Apps Script)
const SHEET_NAME = "Bookings";

/**
 * 1. SEND ALERT MAILS (HTTP POST from frontend or Supabase webhook)
 */
function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ success: false, message: "Empty request body" });
    }

    const payload = JSON.parse(e.postData.contents);

    const bookingId = payload.id || "N/A";
    const cottage = payload.cottage_id || "Cottage";
    const guestName = payload.guest_name || "Guest";
    const guestEmail = payload.guest_email;
    const guestPhone = payload.guest_phone || "N/A";
    const checkIn = payload.check_in || "";
    const checkOut = payload.check_out || "";
    const guests = payload.guests || 1;

    const extras = [
      payload.breakfast ? "Breakfast" : null,
      payload.barbecue ? "Barbecue" : null,
      payload.bonfire ? "Bonfire" : null,
    ].filter(Boolean).join(", ") || "None";

    // A) Send confirmation email to the Guest
    if (guestEmail) {
      MailApp.sendEmail({
        to: guestEmail,
        subject: `The Green Escape — Booking Confirmed (${bookingId})`,
        body:
          `Hi ${guestName},\n\n` +
          `Your reservation at The Green Escape is confirmed!\n\n` +
          `Booking ID : ${bookingId}\n` +
          `Cottage    : ${cottage}\n` +
          `Check-in   : ${checkIn}\n` +
          `Check-out  : ${checkOut}\n` +
          `Guests     : ${guests}\n` +
          `Experiences: ${extras}\n\n` +
          `Thank you for choosing The Green Escape!`,
      });
    }

    // B) Send alert email to Admin
    MailApp.sendEmail({
      to: ADMIN_EMAIL,
      subject: `[ALERT] New Booking: ${cottage} (${guestName})`,
      body:
        `New booking received!\n\n` +
        `Booking ID : ${bookingId}\n` +
        `Guest Name : ${guestName}\n` +
        `Guest Email: ${guestEmail || "N/A"}\n` +
        `Guest Phone: ${guestPhone}\n` +
        `Cottage    : ${cottage}\n` +
        `Dates      : ${checkIn} to ${checkOut}\n` +
        `Guests     : ${guests}\n` +
        `Experiences: ${extras}\n`,
    });

    // C) Save booking/contact data to Google Sheet
    saveToSheet([
      new Date(),
      bookingId,
      cottage,
      guestName,
      guestEmail || "",
      guestPhone,
      checkIn,
      checkOut,
      guests,
      extras,
    ]);

    return jsonResponse({ success: true, message: "Alert emails sent and saved to sheet" });
  } catch (err) {
    return jsonResponse({ success: false, message: err.message });
  }
}

/**
 * Optional GET endpoint to verify the Web App URL in a browser.
 */
function doGet() {
  return jsonResponse({
    success: true,
    service: "The Green Escape Alert Mail Service",
  });
}

/**
 * 2. RECEIVE & PROCESS INCOMING ALERT MAILS (Run via Time-Driven Trigger)
 * Searches unread alert/booking emails in Gmail, logs them, and marks them read.
 */
function checkIncomingAlertMails() {
  const threads = GmailApp.search(
    'is:unread (subject:"ALERT" OR subject:"Booking" OR subject:"The Green Escape")',
    0,
    20
  );

  threads.forEach((thread) => {
    const messages = thread.getMessages();
    messages.forEach((msg) => {
      if (!msg.isUnread()) return;

      const sender = msg.getFrom();
      const subject = msg.getSubject();
      const date = msg.getDate();
      const body = msg.getPlainBody().slice(0, 500);

      Logger.log(`Received Alert | From: ${sender} | Subject: ${subject} | Date: ${date}`);
      Logger.log(body);

      // Optional: Forward urgent alerts to another address
      // GmailApp.sendEmail("team@example.com", "Fwd: " + subject, body);

      msg.markRead();
    });
  });
}

function saveToSheet(row) {
  const ss = SHEET_ID
    ? SpreadsheetApp.openById(SHEET_ID)
    : SpreadsheetApp.getActiveSpreadsheet();

  if (!ss) return;

  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Timestamp",
      "Booking ID",
      "Cottage",
      "Guest Name",
      "Guest Email",
      "Guest Phone",
      "Check-in",
      "Check-out",
      "Guests",
      "Experiences",
    ]);
  }

  sheet.appendRow(row);
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
