const express = require("express");

const app = express.Router();

// Get to know about how to access url params from req.params

app.post("/signup", (req, res) => {
    try {
        const { email, password, name } = req.body;

        // Here once we accessed data from the client we insert in the db like 
        // tablename.create({
        // email,password,name
        // })
        res.status(201).json({
            email, password, name
        })
    }
    catch (err) {
        res.status(400).json({
            message: err.message
        })
    }
})


module.exports = app;