const mongoose = require("mongoose");

const postSchema = mongoose.Schema({
  title:{
    type:String,
    required:true
  } ,
  content: String,
  author: String, // Author name
  dateAndTime: {
    type: Date,
    default: Date.now //live time and date
  },
  mobile:{
    type:Number
  }
 
});

module.exports = mongoose.model("Post", postSchema);
