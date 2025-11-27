const express = require('express');
const users = require('./MOCK_DATA.json');
const fs = require('fs');
const mongoose = require('mongoose');
const { type } = require('os');

const app = express();
app.use(express.json());


//connection
mongoose
.connect("mongodb://127.0.0.1:27017/youtube-app-1")
.then(() => console.log("Connected to MongoDB"))
.catch((err) => console.log("Error connecting to MongoDB:", err));

//schema design
const userSchema = new mongoose.Schema({
  first_name: {
    type: String,
    required: true,
  },
  last_name:{
    type: String,
},
  email:{
    type: String,
    required: true,
    unique: true
  },
  job_title:{
    type: String,
  },
  gender:{
    type: String,
  },
  
},{timestamps:true}
);

//designing model

const User = mongoose.model("User", userSchema);



//middleware-Plugin jo request aur response ke beech mein kaam karta hai
app.use(express.urlencoded({ extended: false })); //yeh middleware hai jo form data ko parse karta hai
const port = 8000;

// ✅ FIXED: Removed duplicate next() call
app.use((req, res, next) => {
  fs.appendFile('log.txt', `${Date.now()}: ${req.method} ${req.path}\n`, (err, data) => {
    req.myUserName = "Pratyush";
    next(); // ab sirf ek baar next() call ho raha hai
  });
});



// app.get('/api/users', (req, res) => {           //agar aage api hai toh json data throw karega 
//                                                 //and agar nahi hai toh html data throw karega
//   return res.json(users);
// })

// app.get('/users',(req,res)=>{
//   const html = `
//   <ul>
//   ${users.map(user => `<li>${user.first_name} ${user.last_name}</li>`).join('')}
//   </ul>`
// })


// ✅ Fixed the logic: id param route alag banaya


//REST API
app.get("/api/users",(req,res)=>{
  res.setHeader("X-myName","Pratyush");
  return res.json(users);
});

app
.route("/api/users/:id")
.get((req, res) => { 
  const id = Number(req.params.id);
  const user = users.find(u => u.id === parseInt(id));
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  return res.json(user);
});




app
  .route('/api/users')

  // .get((req, res) => {
  //   const id = req.params.id;
  //   const user = users.find(u => u.id === parseInt(id));
  //   return res.json(user);
  // })

  
  .patch((req,res)=>{
    return res.json({status:"pending"});
  })


  // .post((req, res) => {
  //   return res.json({ status: "pending" });
  // })


  .put((req, res) => {
    return res.json({ status: "pending" });
  })
  .delete((req, res) => {
    return res.json({ status: "pending" });
  });



// app.patch('/api/users/:id',(req,res) => {
//   return res.json({status:"pending"});
// });

// app.put('/api/users/:id',(req,res) => {
//   return res.json({status:"pending"});
// });

// app.delete('/api/users/:id',(req,res) => {
//   return res.json({status:"pending"});
// });


app.post('/api/users',async(req,res) => {
  const body=req.body;
  
  if(!body.first_name || !body.last_name || !body.email || !body.gender || !body.job_title){
    return res.status(400).json({status:"failed",message:"Please provide all the details"});
  }

  const result = await User.create({
  first_name: body.first_name,
  last_name: body.last_name,
  email: body.email,
  gender: body.gender,
  job_title: body.job_title, 
});
    console.log('result', result);
    return res.status(201).json({ status: "success", id: result._id });
  });
  
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
