const QuizzModel = require("../Models/Quizz");
// Create and Save a new quizz
exports.create = async (req, res) => {
  if (!req.body) {
    res.status(400).send({ message: "Content can not be empty!" });
  }

  const quizz = new QuizzModel({
    question: req.body.question,
    sugg1: req.body.sugg1,
    sugg2: req.body.sugg2,
    sugg3: req.body.sugg3,
    reponse: req.body.reponse,
    chapiter : req.body.chapiter
  });

  await quizz
    .save()
    .then((data) => {
      res.send({
        message: "quizz created successfully!!",
        quizz: data,
      });
    })
    .catch((err) => {
      res.status(500).send({
        message: err.message || "Some error occurred while creating quizz",
      });
    });
};
// Retrieve all By Chapiter quizzs from the database.
exports.findAllByChapiter = async (req, res) => {
  try {
    const quizz = await QuizzModel.find({chapiter : req.body.chapiter}).populate('chapiter');
    res.status(200).json(quizz);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

// Update a quizz by the id in the request
exports.update = async (req, res) => {
  if (!req.body) {
    res.status(400).send({
      message: "Data to update can not be empty!",
    });
  }

  const id = req.params.id;

  await QuizzModel.findByIdAndUpdate(id, req.body, { useFindAndModify: false })
    .then((data) => {
      if (!data) {
        res.status(404).send({
          message: `QUIZZ not found.`,
        });
      } else {
        res.send({ message: "QUIZZ updated successfully." });
      }
    })
    .catch((err) => {
      res.status(500).send({
        message: err.message,
      });
    });
};
