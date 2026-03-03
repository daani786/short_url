const {nanoid} = require("nanoid");
const URL = require("./../models/url");

async function handleGenerateNewShortURL(req, res) {
  const body = req.body;
  if (!body.url) {
    return res.status(400).json({error: "url is required"})
  }
  const shortID = nanoid(8);
  console.log('shortID', shortID);
  await URL.create({
    shortId: shortID,
    redirectUrl: body.url,
    visitHistory: [],
  });
  return res.render("home", {
    id: shortID,
  })
  //return res.json({id: shortID});
}

async function handleURL(req, res) {
  const shortId = req.params.shortId;
  const result = await URL.findOneAndUpdate({
    shortId
  }, {
    $push: {
      visitHistory: {
        timestamp: Date.now(),
      }
    }
  });
  console.log('result.redirectUrl', result.redirectUrl);
  return res.redirect(result.redirectUrl);
}

async function handleGetAnalytics(req, res) {
  const shortId = req.params.shortId;
  const result = await URL.findOne({shortId});
  return res.json({
    totalClicks: result.visitHistory.length,
    analytics: result.visitHistory,
  });
}

module.exports = {
  handleGenerateNewShortURL,
  handleURL,
  handleGetAnalytics
};