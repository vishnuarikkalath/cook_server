const mongoose=require('mongoose')

const connectionString=process.env.CONNECTION_STRING

mongoose.connect(connectionString).then(res=>{
    console.log("cookpedia server connected to mongoDb Atlas");
    
}).catch(err=>{
    console.log("connection failed");
    console.log(err);
    
    
})