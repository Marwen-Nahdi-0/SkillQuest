const mongoose = require('mongoose');
const QuizzSchema = new mongoose.Schema({
    question : String,
    sugg1 : String ,
    sugg2 : String,
    sugg3 : String,
    reponse : String,
    chapiter:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Chapiter'
    }
    
})

const Quizz = mongoose.model('Quizz',QuizzSchema)

module.exports = Quizz;