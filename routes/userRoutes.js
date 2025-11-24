import express from 'express';
import { ViewAllUsers,ViewOneUser,UpdateUser,DeleteUser} from '../controllers/userController.js';
const router=express.Router();
// import multer helper
import upload from '../multerconfig.js'; 


router.get('/', ViewAllUsers);
router.get('/:id', ViewOneUser);
router.put('/:id', upload.single('profilepic'), UpdateUser);
router.delete('/:id', DeleteUser);

export default router;