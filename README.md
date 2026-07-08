# 🚦 Redis Rate Limiter using Express.js

A simple and efficient **Rate Limiter** built using **Node.js**, **Express.js**, and **Redis**.

This project limits the number of requests a client can make within a fixed time window using Redis as a distributed counter.

---

## 📌 Features

- Fixed Window Rate Limiting
- Express.js Middleware
- Redis-based request tracking
- Automatic key expiration
- Returns HTTP **429 Too Many Requests**
- Suitable for distributed applications
- Lightweight and beginner-friendly implementation

---

## 🛠 Tech Stack

- Node.js
- Express.js
- Redis
- ioredis
- ip

---

## 📂 Project Structure

```
rate-limiter/
│
├── index.js          # Express server & rate limiting middleware
├── redis.js          # Redis connection
├── package.json
├── package-lock.json
└── README.md
```

---

## ⚙️ How It Works

1. Every incoming request retrieves the client's IP.
2. Redis stores the number of requests made by that IP.
3. The request count is incremented using:

```javascript
INCR <ip>
```

4. If it is the first request, Redis sets an expiry timer.

```javascript
EXPIRE <ip> 30
```

5. If requests exceed the allowed limit, the server responds with:

```
HTTP 429 Too Many Requests
```

Otherwise, the request proceeds normally.

---

## 🔄 Flow Diagram

```
Client Request
       │
       ▼
Get Client IP
       │
       ▼
Redis INCR(IP)
       │
       ▼
First Request?
       │
   Yes ▼ No
Set Expiry
       │
       ▼
Request Count > Limit ?
       │
   ┌───┴────┐
   │        │
 Yes       No
   │        │
429 Error   Continue
```

---

## 📦 Installation

### Clone the repository

```bash
git clone https://github.com/yourusername/redis-rate-limiter.git

cd redis-rate-limiter
```

### Install dependencies

```bash
npm install
```

### Start Redis

If Redis is installed locally:

```bash
redis-server
```

Or connect to your Redis Cloud instance by updating the Redis configuration.

---

## ▶️ Run

```bash
node index.js
```

Server starts on

```
http://localhost:8000
```

---

## 🧪 Testing

Open another terminal and run:

### Linux / macOS

```bash
for i in {1..10}
do
curl http://localhost:8000
done
```

### Windows PowerShell

```powershell
1..10 | ForEach-Object {
    Invoke-WebRequest http://localhost:8000
}
```

The first **5 requests** will succeed.

The remaining requests will return:

```json
{
  "message": "Too Many Requests"
}
```

---

## ⚙️ Configuration

Inside `index.js`

```javascript
const MAX_REQUESTS = 5;
const TIME_WINDOW = 30;
```

You can change these values to control:

- Maximum requests allowed
- Time window duration

---

## 📖 Redis Commands Used

### Increment Counter

```
INCR key
```

Atomically increases the request count.

---

### Set Expiration

```
EXPIRE key seconds
```

Automatically deletes the key after the time window.

---

## 📈 Example

Suppose

```
Limit = 5 requests
Window = 30 seconds
```

| Request | Result |
|---------|--------|
| 1 | ✅ Allowed |
| 2 | ✅ Allowed |
| 3 | ✅ Allowed |
| 4 | ✅ Allowed |
| 5 | ✅ Allowed |
| 6 | ❌ 429 Too Many Requests |
| 7 | ❌ 429 Too Many Requests |

After **30 seconds**, the counter resets automatically.

---

## 🚀 Why Redis?

Using Redis provides several advantages:

- Extremely fast (in-memory)
- Atomic operations
- Supports distributed servers
- Automatic key expiration
- Suitable for production systems

---

## 📌 Current Algorithm

This project implements the **Fixed Window Counter Algorithm**.

Advantages:

- Easy to implement
- Fast
- Low memory usage

Limitations:

- Allows bursts near window boundaries

---

## 🔮 Possible Improvements

- Sliding Window Log
- Sliding Window Counter
- Token Bucket Algorithm
- Leaky Bucket Algorithm
- User-based rate limiting
- API key-based limiting
- JWT authentication integration
- Different limits for different routes
- Logging and analytics dashboard
- Redis Cluster support

---

## 💡 HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | Request Allowed |
| 429 | Too Many Requests |

---

## 📚 Dependencies

```json
{
  "express": "^5.x",
  "ioredis": "^5.x",
  "ip": "^2.x"
}
```

---

## ⭐ If you found this project helpful, consider giving it a star!
