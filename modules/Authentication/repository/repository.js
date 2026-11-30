import mongoose from 'mongoose';
import User from '../model/model.js';
import UserOTPVerify from '../model/otp.model.js';


const OTP_EXPIRE_WINDOW_MS = 5 * 60 * 1000;

const registerRepository = async (data) => {
    try {

        const checkEmail = await User.findOne({ email: data.email });
        if (checkEmail) {
            return {
                status: 409,
                success: false,
                message: "User with this email already exist!"
            }
        }


        const saveUser = await User.create(data);

        return saveUser


    }
    catch (error) {
        throw error
    }
}

const findUserByEmail = async (email) => {
    return User.findOne({ email });
};

const findUserById = async (id) => {
    return User.findById(id);
};

const updateUserPassword = async (id, password) => {
    return User.findByIdAndUpdate(id, { password }, { runValidators: true });
};

const saveUserOTP = async (id, otp, purpose) => {
    const user = await UserOTPVerify.findOneAndUpdate(
        { userId: new mongoose.Types.ObjectId(id), purpose },
        {
            otp,
            purpose,
            expireAt: new Date(Date.now() + OTP_EXPIRE_WINDOW_MS),
        },
        {
            returnDocument: "after",
            upsert: true,
            setDefaultsOnInsert: true,
        },
    );

    return user;
};


const deleteUserOTP = async (userId, purpose) => {
    try {
        await UserOTPVerify.findOneAndDelete({
            userId: new mongoose.Types.ObjectId(userId),
            purpose,
        });
    } catch (err) {
        throw new Error(err.message);
    }
};

const verifyUserOTP = async (email, otp) => {
    const user = await User.findOne({ email });
    if (!user) {
        return {
            success: false,
            status: 400,
            message: "Invalid or expired OTP.",
        };
    }

    const otpRecord = await UserOTPVerify.findOne({
        userId: user._id,
        otp,
        purpose: "email_verification",
        expireAt: { $gt: new Date() },
    });

    if (!otpRecord) {
        return {
            success: false,
            status: 400,
            message: "Invalid or expired OTP.",
        };
    }

    user.isVerified = true;
    user.isActive = true;
    await user.save();
    await UserOTPVerify.deleteOne({ _id: otpRecord._id });

    return {
        success: true,
        status: 200,
        message: "Email verified successfully.",
    };
};

const consumePasswordResetOTP = async (email, otp) => {
    const user = await User.findOne({ email });

    if (!user) {
        return {
            success: false,
            status: 400,
            message: "Invalid or expired OTP.",
        };
    }

    const otpRecord = await UserOTPVerify.findOneAndDelete({
        userId: user._id,
        otp,
        purpose: "forgot_password",
        expireAt: { $gt: new Date() },
    });

    if (!otpRecord) {
        return {
            success: false,
            status: 400,
            message: "Invalid or expired OTP.",
        };
    }

    return {
        success: true,
        status: 200,
        message: "OTP verified successfully.",
        userId: user._id.toString(),
    };
};

export {
    registerRepository,
    findUserByEmail,
    findUserById,
    updateUserPassword,
    saveUserOTP,
    deleteUserOTP,
    verifyUserOTP,
    consumePasswordResetOTP,
};