import express from "express";
import { CreateBlog, deleteBlog, getAllBlogs, getOneBlogs,updateBlog } from "../controllers/blogControllers.js";
// we use express router to setup routing in node  



const router= express.Router(); 

router.get('/', getAllBlogs); 
router.get('/:id',getOneBlogs);
router.post('/',CreateBlog);
router.delete('/:id',deleteBlog); 
router.put('/:id',updateBlog);

// export the router to be used in server.js
export default router;
