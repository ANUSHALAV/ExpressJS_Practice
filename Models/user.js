const mongoose = require('mongoose'); //mongoose require

mongoose.connect('mongodb://localhost:27017/CRUD'); //connection

const userSchema =new mongoose.Schema({
    profile:String,
    name:String,
    email:String
}); //ready schema

const user = mongoose.model('User',userSchema); //create schema

module.exports = user; //export user model