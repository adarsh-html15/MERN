const express = require('express');
const app = express()
const port = 3000

const path = require('path')

app.set("view engine","ejs");

app.set("views", path.join(__dirname, "views"))
// we use this so we can acccess our vies dirctory if we are running our code thorungh outside of any other diectory

app.get('/', (req, res) => {
    // ejs me ham file ko render krte hai 
    res.render('home.ejs')
    
    //   res.send('Hello World!')
})

//dice
app.get("/rolldice",(req, res)=>{
    let random = Math.floor(Math.random()*6 + 1)
    
    res.render("diceRoll", { random })
})

//insta
// app.get('/ig/:username',(req, res)=>{
    //     const {username} = req.params;
    //     res.render("insta" , { username })
    // })
    
    
    // using instadata
    
    app.get('/ig/:username',(req, res)=>{
    const instaData = require('./data.json')
    const {username} = req.params;
    let data = instaData[username]
        if (username == 'cats' || username == "dogs") {
            res.render("insta2",{data})
        }else{
            res.send(
                `<h1>404! data not found</h1>`

            )
        }

})



app.get("/test",(req, res)=>{
    res.send("hi this is test file")
})

app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})
