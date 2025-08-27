const userModel = require("../model/user.model")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

// Register view
module.exports.registerView = (req,res)=>{
    res.render("register")
}

// Login view
module.exports.loginView = (req,res)=>{
    res.render("login")
}

// Register user
module.exports.registerUser = async(req,res)=>{
    try {
        const {username, password} = req.body
    const existUser =  await userModel.findOne({username})
    if(existUser){
        return res.status(400).send("User already exists!")        
    }
    const hasedPassword = await bcrypt.hash(password,10)

    const user = await userModel.create({
        username,
        password:hasedPassword
    })

    const token = jwt.sign({
        id:user._id,
        username:user.username
    },"nodebackup",{expiresIn:"1h"})
    res.cookie("token",token,{
        httpOnly:true,
        secure:false
    })

res.status(201).send({ message: "User registered successfully", user })

    } catch (error) {
        console.log(error)
        res.status(500).send("Error while registering user")
    }
    
}

// login user

module.exports.loginUser = async(req,res)=>{
    try {
         const {username,password} = req.body;
    const user = await userModel.findOne({username})
    if(!user){
        return res.status(400).send("user not found")
    }
    const isMatch = bcrypt.compare(password,user.password)
    if(!isMatch){
        return res.status(400).send("Invalid credentials!")
    }
    const token = jwt.sign({
        id:user._id,
        username:user.username
    },"nodebackup",
{expiresIn:"1h"})
res.cookie("token",token,{
    httpOnly:true,
    secure:false
})
 res.status(200).send({ message: "Login successful!", user });
    } 
    catch (error) {
        res.status(500).send("Error while logging in")
    }
}