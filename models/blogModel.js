import mongoose from "mongoose";

// create  a plan for ur data(blueprint)

const {Schema} = mongoose 

// Schema=Blueprint 

const BlogSchema= new Schema(
    {
        title:{type:String, required:true},
        snippet:{type:String, required:true},
        body:{type:String, required:true},
        // reference user
        createdBy:{
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }
    },
    // timestamps=> Tells us when sth is created or Edited
    {timestamps:true}
)                  

// create the actuall collection/model

const Blog= mongoose.model('Blog', BlogSchema);

// export for use in other files
export default Blog;