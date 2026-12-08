# EJS Notes

## EJS kya hai?

EJS (Embedded JavaScript) ek template engine hai. Iski madad se HTML ke andar JavaScript values aur logic use karke dynamic pages banaye ja sakte hain. EJS template files ka extension `.ejs` hota hai.

## EJS tags aur interpolation syntax

- `<%= value %>`: value ko HTML me print karta hai aur HTML characters escape karta hai.
- `<%- value %>`: HTML ko bina escape kiye print karta hai. Sirf trusted HTML ke liye use karein.
- `<% code %>`: JavaScript logic chalata hai, lekin output print nahi karta. Isse loops aur conditions likh sakte hain.

Example:

```ejs
<h1>Welcome, <%= username %>!</h1>

<% if (isLoggedIn) { %>
  <p>You are logged in.</p>
<% } %>
```

Express route se template ko values bhejne ka example:

```js
res.render("home", { username: "Aman", isLoggedIn: true });
```

## Express me EJS setup

```js
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
```

- `view engine` Express ko batata hai ki pages render karne ke liye EJS use karna hai.
- `views` setting templates ke folder ka path batati hai.
- `__dirname` current JavaScript file ke folder ka absolute path hota hai. `path.join` se `views` ka path banta hai.

## Routes aur page render karna

```js
app.get("/", (req, res) => {
  res.render("home.ejs");
});
```

- `app.get(path, callback)` kisi URL par GET request handle karta hai.
- `req` request ki details aur `res` response bhejne ke liye hota hai.
- `res.render()` EJS template ko HTML me render karke browser ko bhejta hai.
- Is project me `/` home page dikhata hai aur `/test` simple text response bhejta hai.

## Server start karna

```js
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
```

`app.listen()` Express server ko diye gaye port par start karta hai. Is project me port `3000` hai.

## `home.ejs` me HTML aur JavaScript

EJS file me normal HTML likh sakte hain. Is project ke `home.ejs` me heading, paragraph, button aur inline JavaScript function hai. Button ka `onclick="changes()"` browser me `changes()` function chalata hai aur `alert()` message dikhata hai. Yeh browser-side JavaScript hai; EJS tags server par page render hote waqt process hote hain.

## Nodemon se development server chalana

`package.json` me `start` aur `dev` scripts `nodemon index.js` chalati hain. Nodemon file changes dekh kar server ko restart karta hai.

```bash
npm run dev
```
