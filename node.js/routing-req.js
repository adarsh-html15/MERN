const http = require('node:http');


const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'text/html');

    if (req.url === '/') {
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
    }
});

const port = Number(process.env.PORT) || 3000;
server.listen(port, '127.0.0.1', () => {
    console.log(`Listening on http://127.0.0.1:${port}`);
});
