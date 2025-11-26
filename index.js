const express = require("express");  // Importing express module 

const { methodUrlPrint } = require("./middleware/basic");

const gt = require("./methods/get");
const pst = require("./methods/post");
const dlt = require("./methods/delete");
const pt = require("./methods/put");


const app = express();  // This will return an express object to define routes, middleware and listen to server 
const port = 3000;     // Port is used to listen to all request and each server should have different port 

app.use(express.json());   // express json is used to access json body from client 

app.use(methodUrlPrint);   // Middleware to print method and URL 

app.use("/getreq", gt);
app.use("/postreq", pst);
app.use("/delreq", dlt);
app.use("/putreq", pt);




// Simple get request check  


app.get('/', (req, res) => {
    res.status(200).json({
        message: "Server is working fine"
    })
})


app.use((req, res, next) => {
    res.status(404).json({
        message: "Page not found"
    })
})


app.listen(port, () => {
    console.log("Server is started");  // checking server is started or not 
})
