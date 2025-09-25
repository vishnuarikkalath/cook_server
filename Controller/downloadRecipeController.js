const downloadRecipes=require('../Model/downloadRecipe')
const userDownloadRecipes=require('../Model/userDownload')

exports.addDownloadRecipeController=async(req,res)=>{
    console.log("inside addDownloadRecipeController");

    const {id}=req.params
    const {name,image,cuisine}=req.body
    const userId=req.userId

    try {

        const existingRecipe=await downloadRecipes.findOne({recipeId:id})
        const existingUserRecipe=await userDownloadRecipes.findOne({recipeId:id,userId})

        if(!existingUserRecipe){

            const newUserDownloadRecipe=new userDownloadRecipes({recipeId:id, recipeName:name, recipeImage:image, userId})
            await newUserDownloadRecipe.save()
        }

        if(existingRecipe){

            // incremnt count

          existingRecipe.count+=1
          await existingRecipe.save()
          res.status(200).json()
        }
        else{
            // add data as new document
         const  newDownloadRecipe=new downloadRecipes({recipeId:id ,recipeName:name ,recipeImage:image ,recipeCuisine:cuisine, count:1})
         await newDownloadRecipe.save()
         res.status(200).json(newDownloadRecipe)
        }
        


        
    } 
    catch (err) {
        res.status(401).json(err)
    }
    
}

exports.userDownloadController=async(req,res)=>{

   console.log( "inside userDownloadController ");

   const userId = req.userId

   try{

    const userDownload= await userDownloadRecipes.find({userId})
    res.status(200).json(userDownload)
    
   }
  catch(err){

    res.status(401).json(err)
    
   }

    
    
}

exports.getDownlodedListController=async(req,res)=>{
    console.log('inside GetDownlodedList');
    try {
        const allDownloads=await downloadRecipes.find()
        res.status(200).json(allDownloads)
    } catch (error) {
        res.status(406).json(error)
    }
}