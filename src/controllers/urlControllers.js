const shortid = require("shortid");
const redisClients = require("../config/redis");

// Hash function to distribute keys among Redis clients
function getRedisClient(key) {
  const hash = key.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return redisClients[hash % redisClients.length];
}
exports.shortenUrl = async (req, res) => {
  const { url } = req.body;

  if (!url) return res.status(400).json({ error: "URL is required" });

  const shortId = shortid.generate();
  const redisClient = getRedisClient(shortId);

  await redisClient.set(shortId, url);
  res.json({ shortUrl: `http://localhost:${process.env.PORT}/${shortId}` });
};

exports.redirectUrl = async (req, res) => {
  const { shortId } = req.params;

  const redisClient = getRedisClient(shortId);

  const url = await redisClient.get(shortId);
  console.log("Using Redis client for shortId:", shortId, url);
  if (!url) {
    return res.status(404).send("URL not found");
  }
  res.json({
    originalUrl: url,
  });
};
