const http = require('http');
const port = 5151

const toDo = ['Adarsh', 'Devloper', 'amazon'];

http.createServer((req, res) => {

    const { method, url } = req;
    // console.log(method,url);


    if (url.toLowerCase() === "/") {
        if (method === "GET") {
            res.writeHead(200, { "Content-Type": "text/html" });
            // res.write("<h1>This is todos</h1>");
            res.write(toDo.toString());
        } else if (method === "POST") {
            let body = ''
            req.on('error', (err) => {
                console.error(err)
            })
            req.on('data', (chunk) => {
                console.log("chunk:", chunk.toString());
                body += chunk;
            })
            req.on('end', () => {
                console.log("body:", body);
                const recieveData = JSON.parse(body);
                console.log(recieveData);
                toDo.push(recieveData.item);

                console.log("updated todos:", toDo);
                res.writeHead(200, { "Content-Type": "text/plain" });
                res.end("Todo added successfully");
            })
            return;
        } else if (method == 'DELETE') {
            let body = ''
            req.on('data', (chunk) => {
                body += chunk;
            })
            req.on('end', () => {
                const deleteData = JSON.parse(body);
                const deleteItem = deleteData.item;
                const index = toDo.indexOf(deleteItem);

                if (index !== -1) {
                    toDo.splice(index, 1);
                }
                console.log("updated todos:", toDo);
                res.writeHead(200, { "Content-Type": "text/plain" });
                res.end("Todo deleted successfully");
            })
            return;
        }
    } else  {
        res.writeHead(501);
    }
    res.end();

}).listen(port, () => {
    console.log(` to-do is running on port http://localhost:${port}`);

})


