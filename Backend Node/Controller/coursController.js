const coursModel = require('../Models/Cours');
// Create and Save a new cours
exports.create = async (req, res) => {
    if (!req.body) {
        res.status(400).send({ message: "Content can not be empty!" });
    }
    
    const cours = new coursModel({
        name : req.body.name,
        image : req.body.image  , 
        details : req.body.details
    });
    
    await cours.save().then(data => {
        res.send({
            message:"cours created successfully!!",
            cours:data
        });
    }).catch(err => {
        res.status(500).send({
            message: err.message || "Some error occurred while creating cours"
        });
    });
};
// Retrieve all courss from the database.
exports.findAll = async (req, res) => {
    try {
        const cours = await coursModel.find();
        res.status(200).json(cours);
    } catch(error) {
        res.status(404).json({message: error.message});
    }
};

// Update a cours by the id in the request
exports.update = async (req, res) => {
    if(!req.body) {
        res.status(400).send({
            message: "Data to update can not be empty!"
        });
    }
    
    const id = req.params.id;
    
    await coursModel.findByIdAndUpdate(id, req.body, { useFindAndModify: false }).then(data => {
        if (!data) {
            res.status(404).send({
                message: `cours not found.`
            });
        }else{
            res.send({ message: "cours updated successfully." })
        }
    }).catch(err => {
        res.status(500).send({
            message: err.message
        });
    });
};
// Delete a cours with the specified id in the request
exports.destroy = async (req, res) => {
    await coursModel.findByIdAndDelete(req.params.id).then(data => {
        if (!data) {
          res.status(404).send({
            message: `cours not found.`
          });
        } else {
          res.send({
            message: "cours deleted successfully!"
          });
        }
    }).catch(err => {
        res.status(500).send({
          message: err.message
        });
    });
};