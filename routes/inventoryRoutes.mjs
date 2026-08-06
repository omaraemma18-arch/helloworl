import express from 'express';
import { getInventoryPage,addInventory } from '../controllers/inventoryControllers.mjs';

//const express = require("express");
const router = express.Router();
//const Inventory = require('../models/Inventory.mjs')

// router.get('/add-inventory', (req, res) => { // new
//   res.render('addInventory');
// });
router.get('add-inventory',getInventoryPage)


//full route path
///inventory/add-inventory

// router.post('/add-inventory', async(req, res) => { // new
//   try {
//      const newItem = new Inventory(req.body)
//  await newItem.save()
//   //res.render('inventory-added');
//   console.log(req.body);
//   res.send('inventory added successfully');
//   //req.flash('success','Inventory added successfully2');
//   //res.redirect('/inventory/add-inventory');
//   //res.redirect('inventory/signup')
//   }catch(error){
//    console.error(error);
//   }
 
// });

router.post('/add-invetory',addInventory)
// module.exports = router;
export default router;