const mongoose = require("mongoose")

function connectDB(){
    mongoose.connect("mongodb://localhost:27017/jwtdemo")
    .then(()=>{
        console.log("Connected Db")
    })
    .catch((error)=>{
        console.log(error,"Error Occured")
    })
}

module.exports = connectDB