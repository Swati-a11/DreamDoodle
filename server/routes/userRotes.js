import express from 'express';
import {registerUser, loginUser} from '../controller/userController.js';
import userAuth from '../middlewares/auth.js';
import {userCredits} from '../controller/userController.js';
const userRouter = express.Router();


userRouter.post('/register', registerUser);
userRouter.post('/login', loginUser);
userRouter.post('/credits', userAuth , userCredits);

export default userRouter;

// http:localhost:4000/api/users/register
// http:localhost:4000/api/users/login
// http:localhost:4000/api/users/credits