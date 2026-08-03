const express = require("express");
const router = express.Router();
const User = require('../models/User');

router.get('/signup', (req, res) => { // new
  res.render('registration');
});

router.post('/signup', (req, res) => { // new
  console.log(req.body);
res.send('user registered successfully');
});


router.post('/signup', async(req, res) => { // new
  try {
     const newUser = new User(req.body)
 await newUser.save()
  //res.render('inventory-added');
  console.log(newUser);
  //res.send('inventory added successfully');
  req.flash('success','User added successfully2');
  //res.redirect('/inventory/add-inventory');
  res.redirect('/signup')
  }catch(error){
   console.error(error);
  }
 
});




module.exports =router