const express = require("express");
const router = express.Router();


router.get('/add-inventory', (req, res) => { // new
  res.render('inventory');
});

//full route path
///inventory/add-inventory

router.post('/add-inventory', (req, res) => { // new
  //res.render('inventory-added');
  console.log(req.body);
});

module.exports = router;