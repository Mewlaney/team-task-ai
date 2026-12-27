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
    PORT: required("PORT"), 
    JWT_SECRET: required("JWT_SECRET"),
    NODE_ENV: required("NODE_ENV"),
    BASE_URL: required("BASE_URL"), 
    CLIENT_URL: required("CLIENT_URL")
}

export default envConfig;
