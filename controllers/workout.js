const Workout = require("../models/Workout");

module.exports.addWorkout = (req, res) => {
    let newWorkout = new Workout({
        name: req.body.name,
        duration: req.body.duration,
        userId: req.user.id
    });

    return newWorkout.save()
        .then(result => res.status(201).send(result))
        .catch(error => res.status(500).send({ error: error.message }));
};

module.exports.getMyWorkouts = (req, res) => {
    return Workout.find({ userId: req.user.id })
        .then(result => res.status(200).send(result))
        .catch(error => res.status(500).send({ error: error.message }));
};