require("./config/database");
const express = require("express");
const app = express();
const port = 8000;
const cors = require("cors");
const dummyController = require("./app/dummy/controller");
const userRouter = require("./app/user/router");
const authRouter = require("./app/auth/router");
const categoryRouter = require("./app/category/router");
const productRouter = require("./app/product/router");
const orderRouter = require("./app/order/router");

app.use(cors());
app.use(express.json());

// isi data dummy
app.get("/addUser", dummyController.users);
app.get("/addCategories", dummyController.categories);
app.get("/addProducts", dummyController.products);
app.get("/addOrders", dummyController.orders);

app.use("/api/user", userRouter);
app.use("/api/auth", authRouter);
app.use("/api/category", categoryRouter);
app.use("/api/product", productRouter);
app.use("/api/order", orderRouter);

app.get("/", (req, res) => {
    res.send("Backend Tugas Eduwork - Technical Test");
});

// app.use("/api/", productRouterMongo);
app.listen(port, () => {
    console.log(`Backend listening on port ${port}`);
});
