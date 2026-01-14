const mongoose = require('mongoose');
const coursSchema = new mongoose.Schema({
    name :{
        type : String,
        unique : true,
    } ,
    image : String , 
    details :String

})

const Cours = mongoose.model('Cours',coursSchema)

module.exports = Cours;