import mongoose, { model } from "mongoose";

const userSchema = new mongoose.Schema({
    username:{
        required: true,
        type:mongoose.Schema.Types.String,
        unique: true
    },
    displayname: mongoose.Schema.Types.String,
    password: {
        type:mongoose.Schema.Types.String,
        required: true,
    }
})

export const User = mongoose.model('User', userSchema)