import mongoose from "mongoose";

 interface Iteam {
    teamName : string
    creatorId : mongoose.Types.ObjectId;
    teamMembers : mongoose.Types.ObjectId[];
    inviteCode?: string;
    inviteCodeExpiresAt?: Date;
 }

 const teamSchema = new mongoose.Schema<Iteam>({
    teamName : {
        type : String, 
        required : true, 
        trim: true,
        maxlength: 50,
    },
    creatorId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        required : true
    }, 

    teamMembers : [{
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        required : true
    }], 
    inviteCode : {
        type : String,
        required : false,
        unique: true,
        sparse: true
    }, 
    inviteCodeExpiresAt : {
        type : Date,
        required : false
    }
 }, {
    timestamps : true,
 })

 teamSchema.index({teamMembers : 1})


 const Team = mongoose.model<Iteam>("Team" , teamSchema)

 export default Team