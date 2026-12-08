const express = require('express')
const app = express()
const port = 8081

// app.use(express.json());

app.get('/',(req,res)=>{
      res.send(`<h1>hey i am motiki! </h1>`)
})



// app.get('/',(req, res)=>{
//     res.status(200)
//     res.send('hellow world')
    
// })

app.listen(port , ()=>{
  console.log(`the server is running on thr port http://localhost:${8081}`);
  
})