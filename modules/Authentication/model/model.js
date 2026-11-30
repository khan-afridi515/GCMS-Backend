import mongoose from "mongoose";

const registerSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true
    },
    email : {
        type : String,
        unique : true,
        required:true
    },
    password : {
        type : String,
        required : false
    },

    avatar : {
        type : String,
        required : false
    },

    role : {
        type : String,
        enum : ['user', 'admin'],
        default : 'user',
        required : true
    },
    isVerified : {
        type : Boolean,
        default : false,
        required : true
    },
    isActive : {
        type : Boolean,
        default : false,
        required : true
    }
}, {timestamps : true})


export default mongoose.model('User', registerSchema);


