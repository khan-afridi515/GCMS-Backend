import { z } from 'zod';
import {
    changePasswordService,
    loginService,
    requestPasswordResetService,
    registerService,
    resendVerificationOTPService,
    updatePasswordWithResetTokenService,
    verifyEmailService,
    verifyPasswordResetOTPService,
} from '../services/service.js';


const registervalidation = z.object({
    name : z.string({error : "name is required and must be string"}).min(3,{error:"name character must be at least 3", }),
    email : z.string({error:"Email is required"}).email({error: "Invalid email address!"}),
    password : z.string({error:"password is requried"}).min(6, {error : "passwrod must be at least 6 characters!"}),
    confirmpassword : z.string().min(6, {error:"Password must be at least 6 characters!"}),
    role: z.enum(["user", "admin"]).default("user").optional(),
})
    .refine((data) => data.password === data.confirmpassword, {
        message: "Password and confirm password do not match",
        path: ["confirmpassword"]
    });


const registerController = async(req, res) => {
 try{
     const {success, error, data} = registervalidation.safeParse(req.body);
     
     if(!success){
        return res.status(400).json({error:error.issues.map((issue)=>issue.message)})
     }

     const result = await registerService(data);
    
     if(result.status !== 201){
         return res.status(result.status).json({message : result.message})
     }

    return res.status(result.status).json(result);

 }
 catch(error){
    return res.status(500).json({message : error.message || "Something went wrong!"})
 }
}

const verifyEmailValidation = z.object({
    email: z.string({error:"email is required"}).email({ error: "Invalid email address!" }),
    otp: z.string({error:"otp is required"}).regex(/^\d{6}$/, { error: "OTP must be 6 digits." }),
});

const verifyEmailController = async (req, res) => {
    const { success, error, data } = verifyEmailValidation.safeParse(req.body);

    if (!success) {
        return res.status(400).json({
            message: error.issues.map((issue) => issue.message),
        });
    }

    try {
        const result = await verifyEmailService(data);
        return res.status(result.status).json({ message: result.message });
    } catch (error) {
        return res.status(500).json({ message: error.message || "Something went wrong!" });
    }
};

const resendVerificationOTPValidation = z.object({
    email: z.string({ error: "Email is required." }).email({ error: "Invalid email address." }),
});

const resendVerificationOTPController = async (req, res) => {
    const { success, error, data } = resendVerificationOTPValidation.safeParse(req.body);

    if (!success) {
        return res.status(400).json({
            message: error.issues.map((issue) => issue.message),
        });
    }

    try {
        const result = await resendVerificationOTPService(data);
        return res.status(result.status).json(result);
    } catch (error) {
        console.error("Failed to resend email verification OTP:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to resend email verification code.",
        });
    }
};

const requestPasswordResetValidation = z.object({
    email: z.string({error:"email is required"}).email({ error: "Invalid email address!" }),
});

const requestPasswordResetController = async (req, res) => {
    const { success, error, data } = requestPasswordResetValidation.safeParse(req.body);

    if (!success) {
        return res.status(400).json({
            message: error.issues.map((issue) => issue.message),
        });
    }

    try {
        const result = await requestPasswordResetService(data);
        return res.status(result.status).json(result);
    } catch (error) {
        return res.status(500).json({ message: error.message || "Something went wrong!" });
    }
};

const resetPasswordValidation = z.object({
    email: z.string({error:"Email is required"}).email({ error: "Invalid email address!" }),
    otp: z.string({error:"Otp is required"}).regex(/^\d{6}$/, { error: "OTP must be 6 digits." }),
});

const resetPasswordController = async (req, res) => {
    const { success, error, data } = resetPasswordValidation.safeParse(req.body);

    if (!success) {
        return res.status(400).json({
            message: error.issues.map((issue) => issue.message),
        });
    }

    try {
        const result = await verifyPasswordResetOTPService(data);
        return res.status(result.status).json(result);
    } catch (error) {
        return res.status(500).json({ message: error.message || "Something went wrong!" });
    }
};

const updatePasswordValidation = z.object({
    resetToken: z.string({error:"Reset is required"}).min(1, { error: "Password reset token is required." }),
    newPassword: z.string({error:"newPassword is required"}).min(6, { error: "New password must be at least 6 characters." }),
    confirmNewPassword: z.string({error:"Confirm Password is required"}).min(6, { error: "Confirm password must be at least 6 characters." }),
}).refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "New password and confirmation do not match.",
    path: ["confirmNewPassword"],
});

const updatePasswordController = async (req, res) => {
    const { success, error, data } = updatePasswordValidation.safeParse(req.body);

    if (!success) {
        return res.status(400).json({
            message: error.issues.map((issue) => issue.message),
        });
    }

    try {
        const result = await updatePasswordWithResetTokenService(data);
        return res.status(result.status).json(result);
    } catch (error) {
        return res.status(500).json({ message: error.message || "Something went wrong!" });
    }
};

const loginValidation = z.object({
    email: z.string({error:"Email is required"}).email({ error: "Invalid email address!" }),
    password: z.string({error:"Password is required"}).min(1, { error: "Password is required." }),
});

const loginController = async (req, res) => {
    const { success, error, data } = loginValidation.safeParse(req.body);

    if (!success) {
        return res.status(400).json({
            message: error.issues.map((issue) => issue.message),
        });
    }

    try {
        const result = await loginService(data);
        return res.status(result.status).json(result);
    } catch (error) {
        return res.status(500).json({ message: error.message || "Something went wrong!" });
    }
};

const changePasswordValidation = z.object({
    currentPassword: z.string({error:"Current password is required"}).min(1, { error: "Current password is required." }),
    newPassword: z.string({error :"newPassword is required"}).min(6, { error: "New password must be at least 6 characters." }),
    confirmNewPassword: z.string({error:"Confirm password is required"}).min(6, { error: "Confirm password must be at least 6 characters." }),
}).refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "New password and confirmation do not match.",
    path: ["confirmNewPassword"],
});

const changePasswordController = async (req, res) => {
    const { success, error, data } = changePasswordValidation.safeParse(req.body);

    if (!success) {
        return res.status(400).json({
            message: error.issues.map((issue) => issue.message),
        });
    }

    try {
        const result = await changePasswordService({
            ...data,
            userId: req.auth.userId,
        });
        return res.status(result.status).json(result);
    } catch (error) {
        return res.status(500).json({ message: error.message || "Something went wrong!" });
    }
};

export {
    registerController,
    verifyEmailController,
    resendVerificationOTPController,
    requestPasswordResetController,
    resetPasswordController,
    updatePasswordController,
    loginController,
    changePasswordController,
};