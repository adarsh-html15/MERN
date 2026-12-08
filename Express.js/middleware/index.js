const express = require('express');
const app = express()
const port = 3000

// app.use((req, res, next)=>{
//     console.log('hi i am middleware') 
//     // res.send('i am middleware')
//     next();
// })





//utility middleware

// app.use((req,res,next)=>{
//     req.time = new Date(Date.now()).toString()
//     console.log(req.method, req.hostname , req.time);
    
//     next()
// })





// api pass

app.use("/api", (req, res, next) => {
  let { token } = req.query;
  if (token === "Adarsh") {
    next();
  }
  res.send("ACCESS DENIED!");
});

app.get("/api", (req, res) => {
  res.send("data");
});


app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/random', (req, res) => {
  
    
  res.send('this is random page!')
})


app.use((req,res,next)=>{
      res.status(404)
      res.send(`<h1>page is not found</h1>`)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})