const ResultatModel = require("../Models/resultat");

// Create and Save a new Resultat
exports.create = async (req, res) => {
  if (!req.body) {
    res.status(400).send({ message: "Content can not be empty!" });
  }

  const resultat = new ResultatModel({
    resultat: req.body.resultat,
    user: req.body.user,
    chapiter: req.body.chapiter,
    date: Date.now()
  });

  await resultat
    .save()
    .then((data) => {
      res.send({
        message: "Resultat created successfully!!",
        Resultat: data,
      });
    })
    .catch((err) => {
      res.status(500).send({
        message: err.message || "Some error occurred while creating Resultat",
      });
    });
};
// Retrieve all By user Resultats from the database.
exports.findAllByUser = async (req, res) => {
  try {
    const Resultat = await ResultatModel.find({
      user: req.body.user,
    }).populate("chapiter");
    res.status(200).json(Resultat);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

// Update a Resultat by the id in the request
exports.update = async (req, res) => {
  if (!req.body) {
    res.status(400).send({
      message: "Data to update can not be empty!",
    });
  }

  const id = req.params.id;

  await ResultatModel.findByIdAndUpdate(id, req.body, {
    useFindAndModify: false,
  })
    .then((data) => {
      if (!data) {
        res.status(404).send({
          message: `Resultat not found.`,
        });
      } else {
        res.send({ message: "Resultat updated successfully." });
      }
    })
    .catch((err) => {
      res.status(500).send({
        message: err.message,
      });
    });
};
