import dotenv from "dotenv";
dotenv.config();


function required(name :string):string{

    const envData = process.env[name]

    if(!envData){
         throw new Error(`Missing environment variable: ${name}`);
    }
    
    return envData

}



const envConfig = {
    MONGO_URI: required("MONGO_URI"),
    PORT: required("PORT")
}

export default envConfig;
