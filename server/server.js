import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/mongodb.js'
import userRouter from './routes/userRoutes.js'
import imageRouter from './routes/imageRoutes.js'


const port = process.env.port || 4000
const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }));
app.use(cors())
await connectDB()

app.use('/api/image' , imageRouter)
app.use('/api/user' , userRouter)
app.get('/', (req,res)=> res.send("API Working"))


app.listen(port, ()=> console.log('Server running on port', port))

