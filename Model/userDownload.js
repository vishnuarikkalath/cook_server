const mongoose=require('mongoose')

const userDownloadRecipeschema= new mongoose.Schema({

    recipeId:{
        type:String,
        required:true
    },

    recipeName:{
        type:String,
        required:true
    },

    recipeImage:{
        type:String,
        required:true
    },

    userId:{
        type:String,
        required:true
    },

})

const userDownloadRecipes= mongoose.model("userDownloadRecipes",userDownloadRecipeschema)

module.exports=userDownloadRecipes