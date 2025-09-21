const mongoose = require("mongoose");
const { dbHost, dbName, dbPass, dbPort, dbUser } = require("./config");
mongoose.connect(
    `mongodb://${dbUser}:${dbPass}@${dbHost}:${dbPort}/${dbName}?authSource=admin`
);
const db = mongoose.connection;
db.on("error", console.error.bind(console, "connection error: "));
db.once("open", () => {
    console.log("Server mongodb terubung dgn mongoose");
});
