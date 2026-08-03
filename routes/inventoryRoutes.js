const express = require("express");
const router = express.Router();
const Inventory = require('../models/Inventory')

router.get('/add-inventory', (req, res) => { // new
  res.render('addInventory');
});

//full route path
///inventory/add-inventory

router.post('/add-inventory', async(req, res) => { // new
  try {
     const newItem = new Inventory(req.body)
 await newItem.save()
  //res.render('inventory-added');
  console.log(req.body);
  res.send('inventory added successfully');
  //req.flash('success','Inventory added successfully2');
  //res.redirect('/inventory/add-inventory');
  //res.redirect('inventory/signup')
  }catch(error){
   console.error(error);
  }
 
});

module.exports = router;