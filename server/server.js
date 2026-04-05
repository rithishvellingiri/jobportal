import './config/instrument.js'
import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/db.js'
import * as Sentry from "@sentry/node"
import {clerkWebhooks} from './controllers/webhooks.js'
import jobRoutes from './routes/jobRoutes.js'
import userRoutes from './routes/userRoutes.js'
import companyRoutes from './routes/companyRoutes.js'

// Initalzie Express
const app = express()

//connect to db
await connectDB()
// middlewares


app.use(cors())
app.use(express.json({ limit: '5mb' }))
app.use(express.urlencoded({ limit: '5mb', extended: true }))

//routes
app.get('/',(req,res) => res.send('API Working'))
app.get("/debug-sentry", function mainHandler(req,res){
    throw new Error("MY first sentry error mamey");
});
app.post('/webhooks',clerkWebhooks)
app.use('/api/jobs', jobRoutes)
app.use('/api/users', userRoutes)
app.use('/api/company', companyRoutes)

const PORT = process.env.PORT || 5000

Sentry.setupExpressErrorHandler(app);

app.listen(PORT,() =>{
    console.log(`Server is running on port ${PORT}`)
})