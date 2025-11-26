
// Below is the global middleware that will run before every api handler and this is printing the method and url and we are adding userId in req object that will be used in every route handler. Next will pass on the request to next middleware. If will not write next then our request will be stucked 


function methodUrlPrint(req, res, next) {
    console.log("Entered in the middleware\n");
    console.log(`Method is ${req.method} and url is ${req.url}`)

    req.userId = 12;
    next();
}

module.exports = {
    methodUrlPrint
}