import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

cloudinary.config({ 
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,        
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});
const uploadOnCloudinary = async (filePath, folder) => {
    try {
       if (!filePath) return null
       //upload file to cloudinary
       const result = await cloudinary.uploader.upload(filePath, {
        resource_type : "auto"     })
        console.log("file successfully uploaded", response.url);
        return response;    }
    catch (error) {
      fs.unlinkSync("filePath")//remove the locally saved temporary files as the upload failed
       return null;
    }
}
export { uploadOnCloudinary }