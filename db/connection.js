const mongoose=require('mongoose')

const connectionString=process.env.DBCONNECTIONSTRING
mongoose.connect(connectionString).then(res=>{
    console.log("BOOKSTORE DB CONNECTED SUCCESSFULLY");
    
}).catch|(err=>{
    console.log("Mongodb atlas connection failed!!!");
    console.log(err);
    
})