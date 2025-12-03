const express = require('express');
const userRouter = require('./routes/user');
const {logReqRes} = require('./middlewares');
const connectMongoDb = require('./connection');

const app = express();
app.use(express.json());
const port = 8000;

//connection
connectMongoDb("mongodb://127.0.0.1:27017/youtube-app-1").then(() => {
    console.log("Connected to MongoDB");
}).catch((err) => {
    console.error("Error connecting to MongoDB", err);
});

//middleware-Plugin jo request aur response ke beech mein kaam karta hai
app.use(express.urlencoded({ extended: false })); //yeh middleware hai jo form data ko parse karta hai

app.use('/api/users',userRouter);       //userRouter ko /users path pe use kar rahe hain
app.use(logReqRes("log.txt"));      //logging middleware
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
