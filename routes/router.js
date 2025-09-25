const express=require('express')
const recipeController=require('../Controller/recipeController')
const testimonyController=require('../Controller/testimonyController')
const userController=require('../Controller/userController')
const saveRecipeController=require('../Controller/saveRecipeController')
const downloadRecipeController=require('../Controller/downloadRecipeController')

const router=express.Router()
const jwtMiddileware=require('../middleware/jwtMiddleware')

//route to get all recipes

router.get('/all-recipes',recipeController.getAllRecipeController)

// route for add testimony

router.post('/add-feedback',testimonyController.addTestimonyController)

// route for register user

router.post('/register',userController.registerController)

// route for login

router.post('/login',userController.loginController)

//get single

router.get('/recipe/view/:id',jwtMiddileware, recipeController.getRecipeController)

//get related recipie

router.get('/related-recipies',jwtMiddileware, recipeController.getRelatedRecipeController)

// save recipe

router.post('/saveRecipies/:id',jwtMiddileware, saveRecipeController.addToSaveRecipeController)

// get recipe

router.get('/saved-recipies',jwtMiddileware, saveRecipeController.getUserSavedRecipeController)

// delete saved recipes

router.delete('/remove/saved-recipies/:id',jwtMiddileware,saveRecipeController.removeSavedRecipeController)

//download 

router.post('/download/recipies/:id',jwtMiddileware,downloadRecipeController.addDownloadRecipeController)

//userdownload

router.get('/user-download',jwtMiddileware,downloadRecipeController.userDownloadController)

// update profile

router.put('/edit-profile',jwtMiddileware,userController.editUserController)

// get all user

router.get('/all-users',jwtMiddileware,userController.GetAllUsersController)

//get all download recipes

router.get('/download-list',jwtMiddileware,downloadRecipeController.getDownlodedListController)

//get testimony

router.get('/all-feedbacks',jwtMiddileware,testimonyController.getAllFeedbacks)

//update feedback

router.get('/update/feedback/:id',jwtMiddileware,testimonyController.updateFeedbackStatusController)

//get approved feedback

router.get('/all-approved-feedback',testimonyController.getAllApprovedFeedbackController)

// get recipes


router.post('/add/recipe',jwtMiddileware,recipeController.addRecipeController)

// update recipe

router.put('/edit/recipe/:id',jwtMiddileware,recipeController.updateRecipeController)

// delete recipe

router.delete('/delete/recipe/:id',jwtMiddileware,recipeController.deleteRecipeController)


























module.exports=router