const bcrypt = require("bcrypt");
const User = require("../models/User");
const auth = require("../auth");

module.exports.registerUser = (req, res) => {
    let newUser = new User({
        email: req.body.email,
        password: bcrypt.hashSync(req.body.password, 10)
    });

    return newUser.save()
        .then(() => res.status(201).send({ message: "Registered Successfully" }))
        .catch(error => res.status(500).send({ error: error.message }));
};

module.exports.loginUser = (req, res) => {
    return User.findOne({ email: req.body.email })
        .then(result => {
            if (result === null) {
                return res.status(404).send({ message: "No Email Found" });
            }

            const isPasswordCorrect = bcrypt.compareSync(req.body.password, result.password);

            if (isPasswordCorrect) {
                return res.status(200).send({
                    access: auth.createAccessToken(result)
                });
            } else {
                return res.status(401).send({ message: "Email and password do not match" });
            }
        })
        .catch(error => res.status(500).send({ error: error.message }));
};

module.exports.getProfile = (req, res) => {
    return User.findById(req.user.id)
        .then(result => {
            if (result === null) {
                return res.status(404).send({ message: "User not found" });
            }

            result.password = "";

            return res.status(200).send(result);
        })
        .catch(error => res.status(500).send({ error: error.message }));
};