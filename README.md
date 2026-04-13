# Realtime Notifications

A simple Express + Socket.io server for real-time notification delivery.

## Setup

1. Copy `.env.example` to `.env`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```

## API

- `POST /api/notify`
  - Body: `{ title?, message, level?, data? }`
  - Broadcasts the payload to all connected Socket.io clients.

- `GET /api/notifications`
  - Returns saved notification history when `DATABASE_URL` is configured.

- `GET /api/health`
  - Returns a health check status.

## Client Example

Use the client socket event `notification`:

```js
import { io } from 'socket.io-client';

const socket = io('http://localhost:4000');

socket.on('connected', (data) => {
  console.log('Connected:', data);
});

socket.on('notification', (payload) => {
  console.log('Realtime notification:', payload);
});
```

## Notes

- If you want notification history persistence, configure `DATABASE_URL`.
- For a Postgres table, create a `notifications` table with columns:
  - `id SERIAL PRIMARY KEY`
  - `title TEXT`
  - `message TEXT NOT NULL`
  - `level TEXT`
  - `data JSONB`
  - `created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()`
