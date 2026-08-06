import mongoose from 'mongoose';
//const mongoose = require('mongoose')
const inventorySchema = new mongoose.Schema({
    itemName:{
        type:String
    },
    itemCategory:{
        type:String
    },
    itemSupplier:{
        type:String
    },
    itemCost:{
        type:Number
    },
    itemQty:{
        type:Number
    }
});
const Inventory = mongoose.model('Inventory',inventorySchema);
export default Inventory;
//module.exports = mongoose.model('Inventory',inventorySchema);