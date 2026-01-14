const chapiterModel = require('../Models/Chapiter');
// Create and Save a new chapiter
exports.create = async (req, res) => {
    if (!req.body) {
        res.status(400).send({ message: "Content can not be empty!" });
    }
    
    const chapiter = new chapiterModel({
        name : req.body.name,
        video : req.body.video  , 
        cours : req.body.cours
    });
    
    await chapiter.save().then(data => {
        res.send({
            message:"chapiter created successfully!!",
            chapiter:data
        });
    }).catch(err => {
        res.status(500).send({
            message: err.message || "Some error occurred while creating chapiter"
        });
    });
};
// Retrieve all chapiters by cours from the database.
exports.findAllByCours = async (req, res) => {
    try {
        const chapiter = await chapiterModel.find({cours: req.body.cours}).populate('cours');
        res.status(200).json(chapiter);
    } catch(error) {
        res.status(404).json({message: error.message});
    }
};

// Update a chapiter by the id in the request
exports.update = async (req, res) => {
    if(!req.body) {
        res.status(400).send({
            message: "Data to update can not be empty!"
        });
    }
    
    const id = req.params.id;
    
    await chapiterModel.findByIdAndUpdate(id, req.body, { useFindAndModify: false }).then(data => {
        if (!data) {
            res.status(404).send({
                message: `chapiter not found.`
            });
        }else{
            res.send({ message: "chapiter updated successfully." })
        }
    }).catch(err => {
        res.status(500).send({
            message: err.message
        });
    });
};
// Delete a chapiter with the specified id in the request
exports.destroy = async (req, res) => {
    await chapiterModel.findByIdAndDelete(req.params.id).then(data => {
        if (!data) {
          res.status(404).send({
            message: `chapiter not found.`
          });
        } else {
          res.send({
            message: "chapiter deleted successfully!"
          });
        }
    }).catch(err => {
        res.status(500).send({
          message: err.message
        });
    });
};