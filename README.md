# Video Upload API (metadata) — Node.js + Express + MongoDB

## Project summary
This project is a REST API for adding and managing video **metadata** (title, description, url, duration, tags). It demonstrates Express routing, Mongoose integration, schema validation, request validation, and correct HTTP responses.

> **Note:** This API stores video records (metadata) only — not binary video uploads.

---

## Files
- `server.js` — main server entry
- `models/Video.js` — Mongoose schema + model
- `controllers/videosController.js` — route handlers
- `routes/videos.js` — Express routes and request validation
- `utils/errorHandler.js` — 404 + error middleware
- `package.json` — dependencies & scripts
- `.env.example` — environment variables example

---

## Requirements
- Node.js (v18+ recommended)
- MongoDB (local or Atlas)

---

## Install & run

1. Clone repo
```bash
git clone <your-repo-url>
cd video-upload-api
