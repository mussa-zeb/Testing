import mongoose from "mongoose";



let userSchema = mongoose.Schema({
    name: String,
    email: String,
    password: String,
    confirmPassword: String
})

let UserModel = mongoose.model("user", userSchema);

export default UserModel;