const express = require("express");
const {connectToMongoDB} = require("./connect")
const urlRoute = require("./routes/url");

const app = express();
const PORT = 8000;

// MongoDB connection
const mongoUserName = 'root';
const mongoPassword = '1234';
const clusterUrl = 'mongo-db:27017/short-url?authSource=admin'; // e.g., 'localhost:27017/myDB' or Atlas URL part

const dbUrl = `mongodb://${mongoUserName}:${mongoPassword}@${clusterUrl}`;
// console.log('MongoDB URI:', dbUrl);
connectToMongoDB(dbUrl);

app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
app.use("/url", urlRoute);

app.listen(PORT, () => console.log(`server is running on ${PORT}`));