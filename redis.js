const Redis = require("ioredis");
const client = new Redis({
});

//Event Listeners
client.on("connect", () => {
  console.log("Redis client connected");
});

client.on("ready", () => {
  console.log("Redis client ready");
});

client.on("error", (err) => {
  console.error("Redis client error:", err);
});

client.on("close", () => {
  console.log("Redis client closed");
});

module.exports = client;
