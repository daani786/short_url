const express = require("express");
const {connectToMongoDB} = require("./connect")
const urlRoute = require("./routes/url");
const StaticRoute = require("./routes/staticRouter");
const path = require("path");
const URL = require("./models/url");

const app = express();
const PORT = 8000;

// MongoDB connection
const mongoPassword = '1234';
const mongoUserName = 'root';
const clusterUrl = 'mongo-db:27017/short-url?authSource=admin'; // e.g., 'localhost:27017/myDB' or Atlas URL part

const dbUrl = `mongodb://${mongoUserName}:${mongoPassword}@${clusterUrl}`;
// console.log('MongoDB URI:', dbUrl);
connectToMongoDB(dbUrl);

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use("/url", urlRoute);
app.use("/", StaticRoute);
// app.get("/test", async(req, res) => {
//   const allUrls = await URL.find({});
//   console.log('allUrls', allUrls);
//   return res.render("home", {
//     urls: allUrls,
//   });
// })

app.listen(PORT, () => console.log(`server is running on ${PORT}`));