const express = require("express");

const app = express.Router();


// Get to know about how to access url params from req.params

app.get("/paramscheck/:id", (req, res) => {
    const { id } = req.params;
    const userId = req.userId;
    res.status(200).json({
        message: `You Entered this ${id} fromt the URL and middleware added data is ${userId}`
    })
})


// Get to know about how to access query params from URL

app.get("/querycheck", (req, res) => {
    const { name, age } = req.query;
    res.status(200).json({
        message: `Your name is ${name} and age is ${age} that you entered in the queryvariables`
    })
})


module.exports = app;