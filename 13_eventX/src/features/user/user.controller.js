import User from "./userData.js";
import httpError from "../../../middleware/httpError.js";

const UserRegister = async(req,res,next)=>{

    try {

        const {name,email,password,phone} = req.body;

        const newUser = {

          name,email,password,phone  

        }

        const register = new User(newUser);

        await register.save();

        // const register = await User.create({newUser});

        res.status(201).json({success:true,message:"User Data added successfully",register})

    } catch (error) {
        console.log(error.message)
    }

}

export default {UserRegister};