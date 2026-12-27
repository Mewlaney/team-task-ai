import mongoose from "mongoose";


interface Iproject {
  name : string, 
  description?: string , 
  creatorId : mongoose.Types.ObjectId,
  teamId : mongoose.Types.ObjectId
}

const projectSchema = new mongoose.Schema<Iproject>({
    name : {
        type : String, 
        required : true, 
        trim : true
    }, 
    description : {
        type : String , 
        required : false, 
        trim : true

    }, 
     creatorId : {
            type : mongoose.Schema.Types.ObjectId,
            ref : "User",
            required : true
        }, 
    teamId : {
         type : mongoose.Schema.Types.ObjectId,
            ref : "Team",
            required : true
         }
    
}, {
    timestamps : true
})

projectSchema.index({ teamId: 1 });

const Project = mongoose.model("Project", projectSchema)

export default Project