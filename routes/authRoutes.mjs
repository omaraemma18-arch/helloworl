const express = require("express");
const router = express.Router();
const User = require('../models/User.mjs');

//signing up
router.get('/signup', (req, res) => { // new
  res.render('registration');
});

// router.post('/signup', (req, res) => { // new
//   console.log(req.body);
// res.send('user registered successfully');
// });
router.post('/signup', async(req, res) => { // new
  try {
     const newUser = new User(req.body)
 await newUser.save()
  //res.render('inventory-added');
  console.log(req.body);
  res.send('user signed in successfully');
  //req.flash('success','User added successfully2');
  //res.redirect('/inventory/add-inventory');
  //res.redirect('/signup')
  }catch(error){
   console.error(error);
  }
 
});

//login
router.get('/login', (req, res) => { // new
  res.render('login');
});

router.post('/login', async(req, res) => { // new
  try {
     const newUser = new User(req.body)
 await newUser.save()
  console.log(req.body);
  res.send('user login in successfully');
  }catch(error){
   console.error(error);
  }
});




module.exports =router