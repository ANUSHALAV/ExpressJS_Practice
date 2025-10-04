const express = require('express'); //import express module
const app = express(); //create express application
const path = require('path'); //import path module
const userModel = require('./Models/user');

app.set('view engine', 'ejs'); //set ejs as view engine

app.use(express.static(path.join(__dirname, 'public'))); //set public folder as static folder
app.use(express.json()); //when client request to the server so client request body parse into javascript object
app.use(express.urlencoded({ extended: true })); //when user submit the form so this line of code convert form data into javascript object



app.get('/', async (req, res) => {
    const users = await userModel.find();
    res.render('index', { users });
});

app.get('/addUserForm', (req, res) => {
    res.render('addUser');
});

app.post('/addUser', async (req, res) => {
    const newUser = new userModel({
        profile: req.body.profile,
        name: req.body.name,
        email: req.body.email
    });
    await newUser.save();
    res.redirect('/')
});

app.get('/userEditForm/:userId', async (req, res) => {
    const user = await userModel.findOne({ _id: req.params.userId });
    res.render('editUser', { user });
});

app.post('/editUser/:userId', async (req, res) => {
    await userModel.findOneAndUpdate({ _id: req.params.userId}, {
        profile: req.body.profile,
        name: req.body.name,
        email: req.body.email
    });
    res.redirect('/');
});

app.get('/userDelete/:userId',async(req,res)=>{
    const userId = req.params.userId;
    await userModel.findOneAndDelete({_id:userId});
    res.redirect('/');
});


app.listen(3000); //start server on port 3000
