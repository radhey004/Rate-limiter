const express = require("express");
const ip = require("ip");
const redisClient = require("./redis");

const MAX_REQUESTS = 5; // Maximum number of requests allowed
const TIME_WINDOW = 30; // Time window in milliseconds (30 seconds)

// let ip_mapping = {};

const app = express();

// setInterval(() => {
//   ip_mapping = {};
//   console.log("IP mapping cleared");
// }, TIME_WINDOW);

app.use(async (req, res, next) => {
  const my_ip = ip.address();

  // increment out ip request
  const request = await redisClient.incr(my_ip);
  //   ip_mapping[my_ip] = ip_mapping[my_ip] + 1 || 1;
  if (request === 1) {
    await redisClient.expire(my_ip, TIME_WINDOW);
  }

  //   console.log(`received request no. ${ip_mapping[my_ip]} from ${my_ip}`);
  if (request > MAX_REQUESTS) {
    return res.status(429).json({ message: "Too Many Requests" });
  }

  //   if (ip_mapping[my_ip] > MAX_REQUESTS) {
  //     console.error(`Too many requests`);
  //     res.status(429).send("Too Many Requests");
  //   }
  next();
});

app.get("/", (req, res) => {
  console.log("Received a Request");
  res.status(200).send("Ok");
});

app.listen(8000, () => console.log("Server is running on port 8000"));
