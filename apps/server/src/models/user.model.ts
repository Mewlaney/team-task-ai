import mongoose from "mongoose";

interface IUser { 
    name : string ,
    email : string;
    passwordHash : string;
}

const userSchema = new mongoose.Schema<IUser>({
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: { type: String, required: true, select: false },
} , {timestamps : true})


const User = mongoose.model<IUser>("User" , userSchema);

export default User;