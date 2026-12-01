import express from 'express';
import {
    changePasswordController,
    loginController,
    requestPasswordResetController,
    registerController,
    resendVerificationOTPController,
    resetPasswordController,
    updatePasswordController,
    verifyEmailController,
} from '../controller/controller.js';
import { requireAccessToken } from '../middleware/auth.js';
const userRouter = express.Router();

userRouter.post('/signup', registerController);
userRouter.post('/verify-otp', verifyEmailController);
userRouter.post('/resend-otp', resendVerificationOTPController);
userRouter.post('/forgot-password', requestPasswordResetController);
userRouter.post('/reset-password', resetPasswordController);
userRouter.post('/update-password', updatePasswordController);
userRouter.post('/login', loginController);
userRouter.post('/change-password', requireAccessToken, changePasswordController);


export {
    userRouter
}