require('dotenv').config()
const express=require('express')
const cors=require('cors')
require('./dbconnection')
const router=require('./routes/router')


const cookPediaServer=express()
cookPediaServer.use(cors())
cookPediaServer.use(express.json())
cookPediaServer.use(router)
const PORT=process.env.PORT || 3000

cookPediaServer.listen(PORT,()=>{
    console.log(`cookpedia server running at port ${PORT}`);
    
})

cookPediaServer.get('/',(req,res)=>{

    res.status(200).send(`<h1>cookpedia started and waiting for client</h1>`)
})