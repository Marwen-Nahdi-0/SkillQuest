const mongoose = require('mongoose');
const EmailValidSchema = new mongoose.Schema({
    email : {
        type : String,
        unique : true,
    },
    code : String ,
    
})

const EmailValid = mongoose.model('EmailValid',EmailValidSchema)

module.exports = EmailValid;