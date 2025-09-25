const testimonials=require('../Model/testimony')

exports.addTestimonyController=async(req,res)=>{
    console.log("inside add testimony controller");

    const{name,email,message}=req.body

    try {
        const newTestimony=new testimonials({name,email,message})
        await newTestimony.save()
        res.status(200).json(newTestimony)
    } catch (error) {
        res.status(401).json(error)
        
    }
    
}

exports.getAllFeedbacks=async(req,res)=>{
    console.log('inside getAllFeedbacks');
    try {
        const allFeedbacks=await testimonials.find()
        res.status(200).json(allFeedbacks)
    } catch (error) {
        res.status(401).json(error)
    }
}


exports.updateFeedbackStatusController=async(req,res)=>{
    console.log('inside updateFeedbackStatusController');

    const {id}=req.params

    const {status}=req.query
    try {
        const existingFeedback=await testimonials.findById({_id:id})
        existingFeedback.status=status
        await existingFeedback.save()
        res.status(200).json(existingFeedback)

    }
     catch (err) {
        res.status(401).json(err)
    }
}


exports.getAllApprovedFeedbackController=async(req,res)=>{
    console.log('inside getAllApprovedFeedbackController');
    try {
        const allFeedbacks=await testimonials.find({status:"approved"})
        res.status(200).json(allFeedbacks)
    } catch (error) {
        res.status(401).json(error)
    }
}

