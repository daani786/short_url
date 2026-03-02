const express = require("express");
const {handleGenerateNewShortURL, handleURL, handleGetAnalytics} = require("./../controllers/url");
const router = express.Router();

router.post("/", handleGenerateNewShortURL);
router.get("/:shortId", handleURL);
router.get("/analytics/:shortId", handleGetAnalytics);

module.exports = router;