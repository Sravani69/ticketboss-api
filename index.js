index.js
const express = require("express");
const app = express();

app.use(express.json());

// In-memory database
const events = new Map();
const reservations = [];

// Seed event on startup
function seedEvent() {
  const event = {
    eventId: "node-meetup-2025",
    name: "Node.js Meet-up",
    totalSeats: 500,
    availableSeats: 500,
    version: 0
  };
  events.set(event.eventId, event);
}

seedEvent();

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "UP" });
});

// Get event details
app.get("/events/:eventId", (req, res) => {
  const event = events.get(req.params.eventId);
  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }
  res.json(event);
});

// Reserve seats
app.post("/reservations", (req, res) => {
  const { eventId, seats, version } = req.body;

  if (!eventId || !seats || version === undefined) {
    return res.status(400).json({
      status: "REJECTED",
      reason: "Invalid request body"
    });
  }

  const event = events.get(eventId);
  if (!event) {
    return res.status(404).json({
      status: "REJECTED",
      reason: "Event not found"
    });
  }

  // Optimistic locking check
  if (event.version !== version) {
    return res.status(409).json({
      status: "REJECTED",
      reason: "Version conflict. Please retry."
    });
  }

  // Seat availability check
  if (event.availableSeats < seats) {
    return res.status(409).json({
      status: "REJECTED",
      reason: "Not enough seats available"
    });
  }

  // Update event
  event.availableSeats -= seats;
  event.version += 1;

  // Save reservation
  reservations.push({
    reservationId: `rsv-${reservations.length + 1}`,
    eventId,
    seats
  });

  res.json({
    status: "CONFIRMED",
    reservedSeats: seats,
    remainingSeats: event.availableSeats,
    newVersion: event.version
  });
});

// Get all reservations
app.get("/reservations", (req, res) => {
  res.json(reservations);
});

// Start server
app.listen(3000, () => {
  console.log("TicketBoss API running on port 3000");
});
