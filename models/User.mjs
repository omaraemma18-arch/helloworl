const mongoose = require('mongoose')
const userSchema = mongoose.Schema({
    regName:{
        type:String
    },
    regEmail:{
        type:String
    },
    regPhone:{
        type:Number
    },
    regPassword:{
        type:String
    },
    regPasswordConfirm:{
        type:String
    }
});
module.exports = mongoose.model('User',userSchema);