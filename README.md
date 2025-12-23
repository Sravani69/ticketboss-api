# TicketBoss – Event Ticketing API

## Overview
TicketBoss is a lightweight REST API built using Node.js and Express for real-time
event seat reservations. It prevents over-booking using Optimistic Concurrency Control.

## Tech Stack
- Node.js
- Express.js
- In-memory storage

## Architecture & Technical Decisions
- RESTful API design
- Optimistic locking using a `version` field
- Immediate accept/reject responses
- In-memory data store used for simplicity
- No background jobs or queues

## Seed Data
On application startup, the following event is seeded:

```json
{
  "eventId": "node-meetup-2025",
  "name": "Node.js Meet-up",
  "totalSeats": 500,
  "availableSeats": 500,
  "version": 0
}




