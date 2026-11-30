import crypto from 'crypto';
import { sendOTPEmail } from './sendEmail.js';
import { deleteUserOTP, saveUserOTP } from '../modules/Authentication/repository/repository.js';



const OTPGenerate = () => crypto.randomInt(100000, 1000000).toString();



const issueAndSendOTP = async (user, purpose) => {
    const otp = OTPGenerate();

    await saveUserOTP(user._id, otp, purpose);

    try {
        await sendOTPEmail(user.email, otp, purpose);
    } catch (err) {
        await deleteUserOTP(user._id, purpose);
        throw err;
    }

    return {
        email: user.email,
        purpose,
        expiresInMinutes: 5,
    };
};

export {
    issueAndSendOTP
}