const express = require('express')
const app  = express()
const port = 8000;

app.get('/',(req, res)=>{
    res.send("hellow kya hal hai bachho")
})

app.listen(port , ()=>{
    console.log(`the server is running on the port http://localhost:${port}`);
    
})