const http = require('http')

// creating server 
const server = http.createServer((req, res) => {
    //req detaiils
    console.log(req.url, req.method, req.headers);


    //exiting out of event loop (stop srver loop)
    // process.exit();



    // response
    // res.setHeader('Content-type','json')
    res.setHeader('Content-type', 'text/html');
    // res.write('<h1>HI i am adarsh maurya</h1>')
    res.write(`<html>
        <head>
        <title>this is server</title>
        </head>
        <body>
        <h1>this is server h1 tag</h1>
        </body>
        </html>`);
    res.write("<html>");
    res.write('<head> <title>Nodels</title> </head>');
    res.write('<body> <h4> HELLO EVEYONE </h4></body>');
    res.write('</html>');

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