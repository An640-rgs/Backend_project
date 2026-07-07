import {asyncHandler} from "../utils/asyncHandler.js";


const registerUser = asyncHandler(async (req, res) => {
   // get user data from request body
   // validation not empty
   // check if user already exists: username or email
   // check for images,check for avatar
   // upload them to cloudinary, avatar
   // create user project - create entry in db
   // remove password and refresh token field from response
   // check for user creation 
   
   const{username,email,password,fullname} = req.body;
   console.log(req.body)
})
export {registerUser}