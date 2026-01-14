const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");
const User = require("../Models/User");
const EmailValid = require("../Models/EmailValid");

exports.login = async (req, res) => {
  console.log(req.body);
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email: email });
    if (!user) {
        res.status(404).send({
            message: `User not found.`
          });
    }
    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
        res.status(400).send({ message: "Content can not be empty!" });
    }
    console.log("ok")
    res.status(200).send({
        message:"User Connected !!",
        token : jwt.sign({ _id: user._id , email : user.email  }, process.env.JWT_SECRET) 
    }); 
  } catch (err) {
    res.status(500).send({
        message: err.message
      });
  }
};

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "kacemfazeni@gmail.com",
    pass: "drmp omam gvzq pnwb",
  },
});

exports.createMailAdd = async (req, res) => {
  if (!req.body) {
    res.status(400).send({ message: "Content can not be empty!" });
  }
  const emailValid = new EmailValid({
    email: req.body.email,
    code : Math.floor(1000 + Math.random() * 9000)
}); 
emailValid.save();

  
  
  transporter.sendMail({
    to: req.body.email,
    subject: "Verification email",
    html: `Hey !! your code is : ` + emailValid.code,
  }).then(
    res.status(200).send({ message: "mail send" })
  );

};

exports.validateur = async (req, res) => {
  if (!req.body) {
    res.status(400).send({ message: "Content can not be empty!" });
  }
  console.log(req.body.email);
  const emailValid = await EmailValid.findOne({ email: req.body.email });
  console.log(emailValid)
  if(req.body.code === emailValid.code){
    await EmailValid.findByIdAndDelete(emailValid._id);
    res.send({
      message:"Email valide !!", 
      res : true
  }) 

  }else{
    res.send({
      message:"Wrong code!!", 
      res : false
  }) 
  }

  
};
