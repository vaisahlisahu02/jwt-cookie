const express = require("express")
const app = express();
const cookieParser = require("cookie-parser")
const mongoose = require("mongoose")
const path = require("path")


// *** Middlewares ***//
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
const userRoutes = require("./routes/user.routes")

app.set("view engine","ejs")
app.set("views",path.join(__dirname,"views"))

app.use("/user",userRoutes)


module.exports = app;