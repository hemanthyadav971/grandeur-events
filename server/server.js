const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// Persistent JSON Storage
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const inquiriesFile = path.join(dataDir, 'inquiries.json');
const registrationsFile = path.join(dataDir, 'registrations.json');
const newsletterFile = path.join(dataDir, 'newsletter.json');

const readData = (file) => {
  try {
    if (fs.existsSync(file)) {
      return JSON.parse(fs.readFileSync(file, 'utf8'));
    }
  } catch (e) {
    console.error(`Error reading ${file}:`, e);
  }
  return [];
};

const writeData = (file, data) => {
  try {
    fs.writeFileSync(file, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (e) {
    console.error(`Error writing ${file}:`, e);
    return false;
  }
};

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    service: 'Grandeur Events Management API',
    timestamp: new Date().toISOString()
  });
});

// Event Booking / Consultation Inquiry
app.post('/api/inquiries', (req, res) => {
  try {
    const {
      fullName,
      email,
      phone,
      eventType,
      eventDate,
      guestCount,
      eventLocation,
      budgetRange,
      packageSelected,
      requirements
    } = req.body;

    if (!fullName || !email || !phone || !eventType) {
      return res.status(400).json({
        success: false,
        error: 'Please fill in all required fields (Name, Email, Phone, Event Type).'
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        error: 'Please enter a valid email address.'
      });
    }

    const referenceId = `GRD-${Math.floor(100000 + Math.random() * 900000)}`;
    const inquiry = {
      referenceId,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      eventType,
      eventDate: eventDate || 'To be decided',
      guestCount: guestCount || 'Flexible',
      eventLocation: eventLocation || 'Undisclosed / In Discussion',
      budgetRange: budgetRange || 'Standard Consultation',
      packageSelected: packageSelected || 'Custom Experience',
      requirements: (requirements || '').trim(),
      status: 'Confirmed & Assigned to Senior Event Director',
      createdAt: new Date().toISOString()
    };

    const current = readData(inquiriesFile);
    current.unshift(inquiry);
    writeData(inquiriesFile, current);

    return res.status(201).json({
      success: true,
      message: 'Event inquiry successfully scheduled!',
      referenceId,
      inquiry
    });

  } catch (error) {
    console.error('Inquiry error:', error);
    return res.status(500).json({
      success: false,
      error: 'An unexpected error occurred while saving your inquiry.'
    });
  }
});

// Upcoming Event Registration
app.post('/api/event-register', (req, res) => {
  try {
    const { eventId, eventTitle, attendeeName, email, phone, ticketsCount } = req.body;
    if (!eventId || !attendeeName || !email) {
      return res.status(400).json({ success: false, error: 'Name and email are required.' });
    }

    const registrationCode = `TKT-${Math.floor(100000 + Math.random() * 900000)}`;
    const record = {
      registrationCode,
      eventId,
      eventTitle,
      attendeeName: attendeeName.trim(),
      email: email.trim(),
      phone: (phone || '').trim(),
      ticketsCount: Number(ticketsCount) || 1,
      createdAt: new Date().toISOString()
    };

    const current = readData(registrationsFile);
    current.unshift(record);
    writeData(registrationsFile, current);

    return res.status(201).json({
      success: true,
      message: `Registration confirmed for ${eventTitle}!`,
      registrationCode,
      record
    });

  } catch (e) {
    return res.status(500).json({ success: false, error: 'Failed to process event registration.' });
  }
});

// Newsletter Subscription
app.post('/api/newsletter', (req, res) => {
  try {
    const { email } = req.body;
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ success: false, error: 'A valid email address is required.' });
    }

    const current = readData(newsletterFile);
    if (!current.some(item => item.email.toLowerCase() === email.toLowerCase())) {
      current.unshift({
        email: email.toLowerCase().trim(),
        subscribedAt: new Date().toISOString()
      });
      writeData(newsletterFile, current);
    }

    return res.json({
      success: true,
      message: 'Thank you for subscribing to Grandeur VIP Event previews & private showcases.'
    });

  } catch (e) {
    return res.status(500).json({ success: false, error: 'Newsletter subscription failed.' });
  }
});

app.listen(PORT, () => {
  console.log(`✨ Grandeur Events API active on http://localhost:${PORT}`);
});
