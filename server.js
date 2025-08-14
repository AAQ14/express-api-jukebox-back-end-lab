//imports
const express = require('express')
const app = express()
const logger = require('morgan')
const dotenv = require('dotenv').config()
const mongoose = require('mongoose')
const trackRoutes = require('./routes/tracksRoute')

//middleware
app.use(logger('dev'))
app.use(express.json())

//connect to db
mongoose.connect(process.env.MONGODB_URI)
mongoose.connection.on('connectes', ()=>{
    console.log(`Connected to MongoDB ${mongoose.connection.name}`)
})

//routes
app.use('/tracks', trackRoutes)

//local host port
port = (process.env.PORT)
app.listen(port || 3000, ()=>{
    console.log('listening on port 3000')
})