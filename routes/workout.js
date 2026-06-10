const express = require("express");
const router = express.Router();

const workoutController = require("../controllers/workout");
const auth = require("../auth");

router.post("/addWorkout", auth.verify, workoutController.addWorkout);
router.get("/getMyWorkouts", auth.verify, workoutController.getMyWorkouts);

module.exports = router;