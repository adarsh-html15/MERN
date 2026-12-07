const express = require('express')
const app = express()
const port = 8000;

app.use(express.json());

const todo = ["aakansha","adarsh"];

app.get('/', (req, res) => {
    res.status(200)
        .send("hi home page")
})
app.get('/todos', (req, res) => {
   res.status(200).send(todo)
})
app.post('/todos',(req,res)=>{
    let newtodo = req.body.item;
    todo.push(newtodo)
    res.send(todo)
})
app.delete('/todos',(req, res)=>{
    let deleteItem = req.body.item
    for (let i = 0; i < todo.length; i++) {
        if (todo[i] ==deleteItem) {
            todo.splice(i,1);
        }        
    }
    res.send(todo)
})


app.listen(port, () => {
    console.log(`the server is running on the port http://localhost:${port}`);

})