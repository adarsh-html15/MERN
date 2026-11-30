const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'text/html');

    if (req.method === 'GET' && req.url === '/') {
        res.statusCode = 200;
        res.end(`
            <form action="/submitted-data" method="POST">
                <label>Name:</label><br>
                <input type="text" name="username" required><br><br>

                <label>Email:</label><br>
                <input type="email" name="email" required><br><br>

                <label>Phone:</label><br>
                <input type="tel" name="phone"><br><br>

                <label>Message:</label><br>
                <textarea name="message" rows="3"></textarea><br><br>

                <button type="submit">Submit</button>
            </form>
        `);
    } else if (req.method === 'POST' && req.url === '/submitted-data') {
        let body = '';

        req.on('data', (chunk) => {
            body += chunk;
        });

        req.on('end', () => {
            const data = new URLSearchParams(body);
            const submittedData = [
                `Username: ${data.get('username') || ''}`,
                `Email: ${data.get('email') || ''}`,
                `Phone: ${data.get('phone') || ''}`,
                `Message: ${data.get('message') || ''}`
            ].join('\n');

            fs.writeFileSync(path.join(__dirname, 'user-data.txt'), submittedData);
            res.statusCode = 302;
            res.setHeader('Location', '/');
            res.end();
        });
    } else {
        res.statusCode = 404;
        res.end('<h1>Not found</h1>');
    }
});

// starts a simple http server locally on port 3000
server.listen(3000, '127.0.0.1', () => {
    console.log('Listening on 127.0.0.1:3000');
});

// run with `node server.mjs`