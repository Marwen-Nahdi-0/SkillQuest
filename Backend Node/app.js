const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
var cors = require('cors');

const user = require('./Routes/user');
const quizz = require('./Routes/quizz');
const cours = require('./Routes/cours');
const auth = require('./Routes/auth');
const chapiter = require('./Routes/chapiter');
const resultat = require('./Routes/resultat');

const app = express();
app.use(express.json());
app.use(cors());


dotenv.config();
const MONGODB_URI = process.env.MONGODB_URI;
const PORT = process.env.PORT || 5000;


app.use('/user',user);
app.use('/quiz',quizz);
app.use('/cours',cours);
app.use('/auth',auth);
app.use('/chapiter',chapiter);
app.use('/resultat',resultat);



// connection to mongodb and start server
mongoose
  .connect(MONGODB_URI, { dbName: "Test" })
  .then(() => {
    console.log("connected to MongoDb ");
    app.listen(PORT, () => {
      console.log(`server listening on ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Error connecting to mongodb:", err.message);
  });
module.exports = app;
