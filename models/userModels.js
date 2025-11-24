import mongoose from "mongoose"

const {Schema}=mongoose

// the user model will have, name email,password profile picture
//  create schema

const userSchema=new Schema({   
     name:{type:String,required:true,trim :true},
      email:{type:String,required:true,trim :true},
      password:{type:String,required:true},
       profilepic:{type:String}
},{ timestamps:true})   

// create the actual collection/model
const User = mongoose.model('User',userSchema)
// export to use it in user logic




export default User;
