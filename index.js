// import all libraries that we have installed

require('dotenv').config() //loads .env file contents into process.env
const express = require('express')
const cors = require('cors') 
const router=require('./routing/router')
require('./db/connection')//to connect/link/jst establish connection to db atlas and node

// create express server
const bookstoreServer=express()

// enable cors protocol in server app
bookstoreServer.use(cors())
bookstoreServer.use(express.json())//parse json-otherwise undefined
bookstoreServer.use(router)
bookstoreServer.use('/uploads',express.static('./uploads')) //to access all image files from upload image folder to frontend
bookstoreServer.use('/pdf',express.static('./pdf'))
// create port
const PORT=3000

// to run server in port
bookstoreServer.listen(PORT,()=>{
    console.log(`BookStore server started at PORT: ${PORT},and waiting for client request !!! `);
})

// resolving http request
bookstoreServer.get('/',(req,res)=>{
    res.status(200).send(`<h1 style="color:blue">Bookstore server started..and waiting for client requests!!!</h1>`)
})

