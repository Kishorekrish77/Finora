import 'dotenv/config';
import express from 'express';import cors from 'cors';import helmet from 'helmet';import morgan from 'morgan';import rateLimit from 'express-rate-limit';
import connectDB from './config/db.js';import authRoutes from './routes/authRoutes.js';import transactionRoutes from './routes/transactionRoutes.js';import budgetRoutes from './routes/budgetRoutes.js';
const app=express();app.use(helmet());app.use(cors({origin:process.env.CLIENT_URL||'http://localhost:5173'}));app.use(express.json({limit:'1mb'}));app.use(morgan('dev'));app.use('/api',rateLimit({windowMs:15*60*1000,limit:300,standardHeaders:true,legacyHeaders:false}));
app.get('/api/health',(req,res)=>res.json({status:'ok',service:'Finora API'}));app.use('/api/auth',authRoutes);app.use('/api/transactions',transactionRoutes);app.use('/api/budgets',budgetRoutes);
app.use((err,req,res,next)=>{console.error(err);res.status(err.status||500).json({message:err.message||'Internal server error'});});
const port=process.env.PORT||5000;connectDB().then(()=>app.listen(port,()=>console.log(`Finora API running on ${port}`))).catch(err=>{console.error('Startup failed:',err.message);process.exit(1);});
