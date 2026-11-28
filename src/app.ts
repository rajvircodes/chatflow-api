import express from 'express'
import cors from 'cors'
import healthRouter from './routes/health.routes'
const app = express()

app.use(cors())
app.use(express.json())

app.use(express.urlencoded({extended:true}))

// API routes
app.use('/api/health', healthRouter)
export default app