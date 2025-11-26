const express = require("express");

const app = express.Router();

// Get to know about how to access url params from req.params

app.delete("/d/:id", (req, res) => {
    try {
        const { id } = req.params;

        // Here once we accessed data from the client we insert in the db like 
        // tablename.deleteById({
        // _id : id 
        // })
        res.status(201).json({
            message: "User removed"
        })
    }
    catch (err) {
        res.status(400).json({
            message: err.message
        })
    }
})


module.exports = app;