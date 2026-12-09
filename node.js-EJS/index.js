const express = require('express');
const app = express()
const port = 3000

const path = require('path')

<<<<<<< HEAD
// app.use(express.static('public')) // agar main drectory se chala rhe ho to ye chal jayeg a
app.use(express.static(path.join(__dirname, "/public/css"))) 
app.use(express.static(path.join(__dirname, "/public/js"))) 
// for using css and js aur method jo use kiya hai vo islie hai ki bahr ki directory se run karake to bhi chal jaye



=======
>>>>>>> 3fd397e0d7e527d1cfb635da8a170d6dfcc4881e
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
