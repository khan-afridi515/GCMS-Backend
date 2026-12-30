import { issueAndSendOTP } from "../../../shared/issueOtp.js";
import {
    findUserByEmail,
    findUserById,
    registerRepository,
    consumePasswordResetOTP,
    updateUserPassword,
    verifyUserOTP,
} from "../repository/repository.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';



const OTP_PURPOSES = {
    EMAIL_VERIFICATION: "email_verification",
    FORGOT_PASSWORD: "forgot_password",
};


const registerService = async(data) => {
    try{

        const hashPassword = await bcrypt.hash(data.password, 10);

        data.password = hashPassword;
        const result = await registerRepository(data);
            console.log("result", result);
        if(result.status){
            return {
                success : result.success,
                status : result.status,
                message : result.message
            }
        }

        await issueAndSendOTP(result, OTP_PURPOSES.EMAIL_VERIFICATION);

    

        return {
            success: true,
            status: 201,
            message: "User created successfully! OTP sent to your email successfully. Please verify your email.",
            data: {
                name: result.name,
                email: result.email,
                isActive: result.isActive,
                isVerified: result.isVerified,
                role: result.role,
                createdAt: result.createdAt,
                updatedAt: result.updatedAt,
                _id: result._id,
                __v: result.__v,
            }
        };
    }
    catch(error){
        throw error
    }
}

const verifyEmailService = async ({ email, otp }) => {
    return verifyUserOTP(email, otp);
};

const resendVerificationOTPService = async ({ email }) => {
    const user = await findUserByEmail(email);

    if (!user) {
        return {
            success: false,
            status: 404,
            message: "User not found.",
        };
    }

    if (user.isVerified) {
        return {
            success: false,
            status: 400,
            message: "Email is already verified.",
        };
    }

    await issueAndSendOTP(user, OTP_PURPOSES.EMAIL_VERIFICATION);

    return {
        success: true,
        status: 200,
        message: "A new email verification code has been sent.",
    };
};

const requestPasswordResetService = async ({ email }) => {
    const user = await findUserByEmail(email);

    if (user) {
        await issueAndSendOTP(user, OTP_PURPOSES.FORGOT_PASSWORD);
    }

    return {
        success: true,
        status: 200,
        message: "If an account exists for this email, a password reset code has been sent.",
    };
};

const verifyPasswordResetOTPService = async ({ email, otp }) => {
    const resetSecret = process.env.ACCESS_TOKEN_SECRET;
    if (!resetSecret) {
        throw new Error("ACCESS_TOKEN_SECRET must be set.");
    }

    const result = await consumePasswordResetOTP(email, otp);

    if (!result.success) {
        return result;
    }

    return {
        success: true,
        status: 200,
        message: result.message,
        data: {
            resetToken: jwt.sign(
                { sub: result.userId, tokenType: "password_reset" },
                resetSecret,
                { expiresIn: "10m" },
            ),
        },
    };
};

const updatePasswordWithResetTokenService = async ({ resetToken, newPassword }) => {
    const resetSecret = process.env.ACCESS_TOKEN_SECRET;
    if (!resetSecret) {
        throw new Error("ACCESS_TOKEN_SECRET must be set.");
    }

    let payload;
    try {
        payload = jwt.verify(resetToken, resetSecret);
    } catch {
        return {
            success: false,
            status: 401,
            message: "Invalid or expired password reset token.",
        };
    }

    if (
        typeof payload !== "object"
        || payload.tokenType !== "password_reset"
        || typeof payload.sub !== "string"
    ) {
        return {
            success: false,
            status: 401,
            message: "Invalid or expired password reset token.",
        };
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    const user = await updateUserPassword(payload.sub, hashedPassword);

    if (!user) {
        return {
            success: false,
            status: 404,
            message: "User not found.",
        };
    }

    return {
        success: true,
        status: 200,
        message: "Password reset successfully.",
    };
};

const loginService = async ({ email, password }) => {
    const user = await findUserByEmail(email);


    if (!user || !user.password || !(await bcrypt.compare(password, user.password))) {
        return {
            success: false,
            status: 401,
            message: "Invalid email or password.",
        };
    }

    if (!user.isVerified || !user.isActive) {
        return {
            success: false,
            status: 403,
            message: "Verify your email and activate your account before logging in.",
        };
    }

    const accessSecret = process.env.ACCESS_TOKEN_SECRET;
    const refreshSecret = process.env.REFRESH_TOKEN_SECRET;

    if (!accessSecret || !refreshSecret) {
        throw new Error("ACCESS_TOKEN_SECRET and REFRESH_TOKEN_SECRET must be set.");
    }
    // if (accessSecret.length < 32 || refreshSecret.length < 32) {
    //     throw new Error("Token secrets must be at least 32 characters long.");
    // }

    const userId = user._id.toString();
    const accessToken = jwt.sign(
        { sub: userId, email: user.email, role: user.role, tokenType: "access" },
        accessSecret,
        { expiresIn: "4d" },
    );
    const refreshToken = jwt.sign(
        { sub: userId, email: user.email, role: user.role, tokenType: "refresh" },
        refreshSecret,
        { expiresIn: "7d" },
    );

    return {
        success: true,
        status: 200,
        message: "Login successful.",
        data: {
            role : user.role,
            accessToken,
            refreshToken,
            tokenType: "Bearer",
        },
    };
};

const changePasswordService = async ({ userId, currentPassword, newPassword }) => {
    const user = await findUserById(userId);

    if (!user || !user.password) {
        return {
            success: false,
            status: 404,
            message: "User not found.",
        };
    }

    if (!(await bcrypt.compare(currentPassword, user.password))) {
        return {
            success: false,
            status: 400,
            message: "Current password is incorrect.",
        };
    }

    if (await bcrypt.compare(newPassword, user.password)) {
        return {
            success: false,
            status: 400,
            message: "New password must be different from the current password.",
        };
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await updateUserPassword(userId, hashedPassword);

    return {
        success: true,
        status: 200,
        message: "Password changed successfully.",
    };
};


export {
    registerService,
    verifyEmailService,
    resendVerificationOTPService,
    requestPasswordResetService,
    verifyPasswordResetOTPService,
    updatePasswordWithResetTokenService,
    loginService,
    changePasswordService,
}