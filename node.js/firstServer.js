// creating first server
// import http protocal

const http = require('http')

// function aSimpleServer(req,res){
//     console.log(req);

// }

const app = http.createServer(function aSimpleServer(req, res) {
    console.log(req);

})
//port
const port = (4000)
app.listen(port,()=>{
    console.log("server is running");
    
});

