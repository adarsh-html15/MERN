# Express.js Middleware - Notes

## Middleware kya hota hai?

Middleware ek function hota hai jo **request (`req`) aur response (`res`) ke beech** chalta hai. Request server par aane ke baad route handler se pehle middleware us request ko read ya modify kar sakta hai.

Middleware ka common use:

- Request body ko parse karna
- Logging karna
- Authentication/authorization check karna
- Request validation karna
- Error handle karna

## Middleware ka basic format

```js
function myMiddleware(req, res, next) {
    console.log("Request aayi");
    next();
}
```

- `req`: client ki request ki information
- `res`: client ko response bhejne ke methods
- `next()`: agle middleware ya route handler ko chalata hai

`next()` call na karne par, agar response bhi nahi bheja, to request pending reh sakti hai. Agar middleware response bhej de, to aam taur par `next()` call nahi karna chahiye.

## Middleware ka execution order

Middleware usi order mein chalta hai jis order mein use register kiya gaya hai. Isliye body parser ko us route se pehle lagao jo `req.body` use karta hai.

```js
const express = require("express");
const app = express();

app.use(express.json()); // JSON body ko parse karke req.body mein rakhta hai

app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});

app.post("/todos", (req, res) => {
    res.status(201).json({ received: req.body });
});
```

JSON bhejte waqt client ko `Content-Type: application/json` header bhejna hota hai.

## Middleware ke types

### 1. Application-level middleware

`app.use()` se app par lagta hai. Bina path ke lagaya to sabhi routes par chalega.

```js
app.use((req, res, next) => {
    console.log("Har request par chalega");
    next();
});
```

Kisi specific path ke liye:

```js
app.use("/admin", (req, res, next) => {
    console.log("Admin routes ke liye");
    next();
});
```

### 2. Built-in middleware

Express ke saath milne wale middleware:

```js
app.use(express.json()); // JSON request body
app.use(express.urlencoded({ extended: true })); // HTML form body
app.use(express.static("public")); // static files serve karta hai
```

### 3. Router-level middleware

`express.Router()` par middleware laga sakte hain; yeh router ke routes ke liye chalta hai.

```js
const router = express.Router();

router.use((req, res, next) => {
    console.log("Todo router middleware");
    next();
});

router.get("/", (req, res) => {
    res.send("Todos");
});

app.use("/todos", router);
```

### 4. Third-party middleware

External package se install karke use kiya jata hai, jaise request logging ke liye `morgan`.

```js
const morgan = require("morgan");
app.use(morgan("dev"));
```

### 5. Error-handling middleware

Iske **4 parameters** hote hain: `err`, `req`, `res`, `next`. Ise routes/middleware ke baad register karte hain.

```js
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
});
```

Error middleware mein `next(err)` agle error handler ko error bhejta hai. Agar response bhej diya ho, to us request ke liye doosra response mat bhejo.

## Route-specific middleware

Middleware ko kisi ek route ke liye bhi use kar sakte hain:

```js
function checkAccess(req, res, next) {
    const allowed = true; // Yahan apna actual check lagao

    if (!allowed) {
        return res.status(403).send("Access denied");
    }

    next();
}

app.get("/profile", checkAccess, (req, res) => {
    res.send("Profile");
});
```

## Yaad rakhne wali baatein

- Middleware ka order important hai.
- `next()` flow ko aage badhata hai.
- Middleware response bhej sakta hai ya request par kaam karke `next()` call kar sakta hai.
- `express.json()` ke baad hi JSON request ka parsed data `req.body` mein milega.
- Har request ke liye sirf ek response bhejo; response bhejne ke baad `res.send()`/`res.json()` dobara mat call karo.