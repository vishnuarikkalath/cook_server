const jwt =require('jsonwebtoken')

const jwtMiddileware=(req,res,next)=>{

    console.log("inside jwt middileware");
    const token=req.headers["authorization"].split(" ")[1]

    if(token){
        try {

            const jwtResponse=jwt.verify(token,process.env.JWT_PASSWORD)

            req.userId=jwtResponse.userId
            next()
            
        } 
        catch(err) {
             res.status(401).json("Authorizatio is failed....Please login")
        }
        
    }
    else{
        res.status(404).json("Authorization is failed.... token is missing")
    }
    
}
module.exports=jwtMiddileware