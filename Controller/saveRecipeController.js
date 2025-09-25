const saveRecipes=require('../Model/saveRecipeModel')

// add to collection

exports.addToSaveRecipeController=async(req,res)=>{
    console.log("inside addToSaveRecipeController");

    const{id}=req.params
    const userId=req.userId
    const {name,image}=req.body

    try {
        const existingRecipe=await saveRecipes.findOne({recipeId:id,userId})
        if(existingRecipe){
            res.status(406).json("selected recipe already in your collection!!...please add another one")
        }

        else{
            const newRecipe=new saveRecipes({recipeId:id,name,image,userId})
            await newRecipe.save()
            res.status(200).json(newRecipe)
        }
        
    }
    catch(err){
        res.status(401).json(err)
    }
    
}

// get saved recipe

exports.getUserSavedRecipeController=async(req,res)=>{
    console.log("inside getUserSavedRecipeController");

    const userId=req.userId

    try {

        const userRecipeCollection=await saveRecipes.find({userId})
        res.status(200).json(userRecipeCollection)
        
    } catch (err) {

        res.status(401).json(err)
        
    }
    
}

// remove recipe

exports.removeSavedRecipeController=async(req,res)=>{

    console.log("insideremoveSavedRecipeController ");

    const {id}=req.params
    console.log(id);
    

    try {
        
        const removedRecipe=await saveRecipes.findByIdAndDelete({_id:id})

        res.status(200).json(removedRecipe)
    } 
    catch(err) {
        res.status(401).json(err)
    }
    
}