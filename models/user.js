const mongoose = require('mongoose');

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

module.exports = User;