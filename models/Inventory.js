const mongoose = require('mongoose')
const inventorySchema = mongoose.Schema({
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
module.exports = mongoose.model('Inventory',inventorySchema);