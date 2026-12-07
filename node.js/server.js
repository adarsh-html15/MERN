const http = require('http');
// console.log("adarsh");


const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'text/html');
    console.log("adarsh");
    if (req.url === '/') {
        res.write(`
            <h1> Hi this is maine home page.</h1>
            </br>
            <h2>This is nothing</h2>
            <h2><a href ="/form">click for form page</a></h2>
            <h2><a href ="/about">click for about form</a> </h2>
            <h2> <a href ="/contact">click for conatcat form </a></h2>
            <img src="https://content.instructables.com/FIJ/OWWZ/LFL4LF51/FIJOWWZLFL4LF51.jpg"></img>
            
         
            

            `)
    }
    else if (req.url === '/form') {
        res.end(`
            <h2><a href ="/form">click for home page</a></h2>
            <h2><a href ="/about">click for about form</a> </h2>
            <h2> <a href ="/contact">click for conatcat form </a></h2>
            <form action="/submitform" method="POST">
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
    } else if (req.method === 'POST' && req.url === '/submitform') {

        let body = '';

        req.on('data', (chunk) => {
            body += chunk;
            console.log('chunk:', chunk.toString());
        });

        req.on('end', () => {
            console.log('body:', body);
            const formData = new URLSearchParams(body);

            const username = formData.get('username');
            const email = formData.get('email');
            const phone = formData.get('phone');
            const message = formData.get('message');

            console.log({ username, email, phone, message });
            res.write(`<h2>Congrats! Your form has been submitted.</h2>
            <h2><a href="/">Go to home page</a></h2>
            Your submitted data:
            <h2>Username is ${username}<h2>
            <h2>email is ${email}<h2>
            <h2>Phone is ${phone}<h2>
            <h2>massage is ${message}<h2>
            `);
            res.end();
        });
        return;

    } else if (req.url === "/about") {

        res.end(`<h2>About Adarsh Maurya</h2>
            <div>
            <a href ="/">click for home page</a>
            <a href ="/form">click for form</a>
            <a href ="/contact">click for conatact </a>
            </div>
            <p>My name is Adarsh Maurya.</p>
            <p>I am learning web development.</p>
            <p>I am practicing Node.js and the MERN stack.</p>
            <p>This website is part of my learning journey.</p>
            <p>I enjoy creating simple and useful web pages.</p>
            <p>I am working to improve my frontend and backend skills.</p>
            <p>I will keep adding new things as I learn.</p>`
        )
    } else if (req.url === "/contact") {

        res.write(`<h2>Contact</h2>
            <div>
            <a href ="/">click for home page</a>
            <a href ="/form">click for form</a>
            <a href ="/about">click for about page</a>
            </div>
            <p>Thanks for visiting my website.</p>
            <p>If you have a question, you can send me a message.</p>
            <p>Open the form page and enter your name and email.</p>
            <p>You can also add your phone number if you want.</p>
            <p>Write your message in the message box.</p>
            <p>Then click Submit to send the form.</p>
            <p>I will review your message when I can.</p>
           `)
    }
});

const port = 3000;
server.listen(port, '127.0.0.1', () => {
    console.log(`Listening on http://127.0.0.1:${port}`);
});

