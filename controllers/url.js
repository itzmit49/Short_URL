const shortid = require("shortid");
const URL = require("../models/url");

async function handleGenerateNewShortURl(req, res) {
  try {
    const body = req.body;
    if (!body.url) return res.status(400).json({ error: "url is required" });
    const shortID = shortid();
    await URL.create({
      shortId: shortID,
      redirectURL: body.url,
      visitHistory: [],
    });
    return res.json({ id: shortID });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: error.message });
  }
}

async function handleRedirect(req, res) {
  try {
    const shortId = req.params.shortId;
    const entry = await URL.findOne({ shortId });
    if (!entry) {
      return res.status(404).json({ error: "URL not found" });
    }
    entry.visitHistory.push({ timestamps: Date.now() });
    await entry.save();
    return res.redirect(entry.redirectURL);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: error.message });
  }
}

async function handleGetAnalytics(req, res) {
  const shortId = req.params.shortId;
  const entry = await URL.findOne({ shortId });
  return res.json({
    totalCkicks: entry.visitHistory.length,
    analytics: entry.visitHistory,
  });
}

module.exports = {
  handleGenerateNewShortURl,
  handleRedirect,
  handleGetAnalytics,
};
