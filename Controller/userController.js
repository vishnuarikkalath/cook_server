const users=require('../Model/userModel')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')

exports.registerController=async(req,res)=>{
    console.log("inside register controller");

    const{name,email,password}=req.body
    const encryptedpaswd=await bcrypt.hash(password,10)

    try {

        const existingUser=await users.findOne({email})

        if(existingUser){

            res.status(406).json("User Already Registered")
        }
        else{
            const newUser=new users({name,email,password:encryptedpaswd,profileImage:""})
            await newUser.save()
            res.status(200).json(newUser)
        }
        
    } 
    catch (err) {
           res.status(401).json(err)
        
    }
    
}

exports.loginController=async(req,res)=>{

    console.log("inside login controller");

    const{email,password}=req.body

    try {
        const existingUser=await users.findOne({email})
        if(existingUser){

            let isPaswdMatch=await bcrypt.compare(password,existingUser.password)

            if(isPaswdMatch || existingUser.password==password){
                const token=jwt.sign({userId:existingUser._id},process.env.JWT_PASSWORD)

                res.status(200).json({user:existingUser,token})
            }
            else{
                res.status(404).json("invalid email/password")

            }
        }
        else{
            res.status(404).json("invalid email/password")
        }
        
    } 
    catch (err) {

        res.status(404).json(err)
        
    }
    

}

exports.editUserController=async(req,res)=>{
    console.log("editUserController");

    const userId=req.userId

    const {profileimage}=req.body

    try {

        const existingUser=await users.findById({_id:userId})
        existingUser.profileImage=profileimage
        await existingUser.save()
        res.status(200).json(existingUser)
        
    } catch (err) {
        res.status(401).json(err)
        
    }
    
}

exports.GetAllUsersController=async(req,res)=>{
    console.log('inside GetAllUsersController');
    try {
        const allUsers=await users.find({role:"User"})
        res.status(200).json(allUsers)
    } catch (error) {
        res.status(401).json(error)
    }
}

