const recipies=require('../Model/recepieModel')

exports. getAllRecipeController=async(req,res)=>{
    console.log("inside getAllRecipeController");

    try{
        const allRecipes= await recipies.find()
 console.log(allRecipes);
 
        res.status(200).json(allRecipes)
    }
    catch(err){
        res.status(401).json(err)

    }
}
    // get recipie

    exports.getRecipeController=async(req,res)=>{

        console.log("inside get recipie");
        const {id}=req.params
        console.log(id);
        

        try {
            const recipeDetails=await recipies.findById({_id:id})

            console.log(recipeDetails);
            
            res.status(200).json(recipeDetails)
            
        } catch (err) {
            res.status(401).json(err)
            
        }
        
    }
     
    // get related recipie

exports.getRelatedRecipeController=async(req,res)=>{
    console.log("inside getRelatedRcipieController");

   const cuisine=req.query.cuisine

   try { 
    const relatedRecipes=await recipies.find({cuisine})
    res.status(200).json(relatedRecipes)

    
   }
    catch (err) {

        res.status(401).json(err)
    
   }
    
}


exports.addRecipeController=async(req,res)=>{
    console.log('inside addRecipeController');

    const {name, ingredients,instructions,prepTimeMinutes,
        cookTimeMinutes,servings, difficulty,cuisine,caloriesPerServing, image, mealType

    }=req.body

    try {

        const existingRecipe=await recipies.findOne({name})
        if(existingRecipe){
            res.status(406).json("Recipe Already adde")
        }
        else{

            const newRecipe=new recipies({name, ingredients,instructions,prepTimeMinutes,
        cookTimeMinutes,servings, difficulty,cuisine,caloriesPerServing, image, mealType})
        await newRecipe.save()
        res.status(200).json(newRecipe)        }
        
    } catch (err) {

        res.status(401).json(err)
        
    }
    
}

exports.updateRecipeController=async(req,res)=>{

      console.log('inside updateRecipeController');

      const{id}=req.params

    const {name, ingredients,instructions,prepTimeMinutes,
        cookTimeMinutes,servings, difficulty,cuisine,caloriesPerServing, image, mealType

    }=req.body

    try {

        const updateRecipe=await recipies.findByIdAndUpdate({_id:id},{name, ingredients,instructions,prepTimeMinutes,
        cookTimeMinutes,servings, difficulty,cuisine,caloriesPerServing, image, mealType},{new:true})
        await updateRecipe.save()
        res.status(200).json(updateRecipe)
        
    } catch (err) {

        res.status(401).json(err)
        
    }

}

exports.deleteRecipeController=async(req,res)=>{

    console.log("deleteRecipeController");

    const {id}=req.params
    console.log(id);
    

    try {
        
        const deletRecipe=await recipies.findByIdAndDelete({_id:id})

        res.status(200).json(deletRecipe)
    } 
    catch(err) {
        res.status(401).json(err)
    }
    
}

