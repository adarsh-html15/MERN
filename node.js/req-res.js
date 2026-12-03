const http = require('http')

// creating server 
const server = http.createServer((req, res) => {
    // Request details
    console.log(req.url, req.method, req.headers);

    res.setHeader('Content-type', 'text/html');
    res.end(`<html>
        <head>
            <title>This is server</title>
        </head>
        <body>
            <h1>This is server h1 tag</h1>
            <h4>Hello everyone</h4>
        </body>
    </html>`);
})

const port = 4000;
server.listen(port, () => {
    console.log(`our server is running..... http://localhost:${port} `);

})


//  get
//  post
//  put
//  delete
//  patch
