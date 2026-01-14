const mongoose = require('mongoose');
const chapiterSchema = new mongoose.Schema({
    name :{
        type : String,
        unique : true,
    } ,
    video : String , 
    cours:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Cours'
    }

})

const Chapiter = mongoose.model('Chapiter',chapiterSchema)

module.exports = Chapiter;