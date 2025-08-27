const express = require("express");
const router = express.Router();

const {registerView, registerUser , loginView ,loginUser} = require("../controller/user.controller")

// view routes(get request from rendering pages)
router.get("/register",registerView)
router.post("/register",registerUser)


// Auth routes("post request for submitting data")
router.get("/login",loginView)
router.post("/login", loginUser)




module.exports = router;