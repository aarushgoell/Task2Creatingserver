const express = require("express");

const app = express.Router();

app.put("/u/:id", (req, res) => {
    try {
        const { id } = req.params;

        // Here once we accessed id from the client we update in the db by id 
        // tablename.updateById({
        // id
        // },{
        // name : "aarush"
        // })


        res.status(201).json({
            message: "User updated"
        })
    }
    catch (err) {
        res.status(400).json({
            message: err.message
        })
    }
})


module.exports = app;