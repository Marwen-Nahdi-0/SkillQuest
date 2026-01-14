const mongoose = require('mongoose');

const resultatSchema = new mongoose.Schema({
    resultat : Number,
    date:Date,
    user :{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User'
    },
    chapiter:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Chapiter'
    }
})

const Resultat = mongoose.model('Resultat',resultatSchema)

module.exports = Resultat;