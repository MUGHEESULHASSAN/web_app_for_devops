/*import express from 'express'
import cors from 'cors'
import 'dotenv/config' 
import connectDB from './config/mongodb.js'
import connectCloudinary from './config/cloudinary.js'
import userRouter from './routes/userRoute.js'
import productRouter from './routes/productRoute.js'
import cartRouter from './routes/cartRoute.js'
import orderRouter from './routes/orderRoute.js'

//App config
const app = express()
const port = process.env.PORT || 4000
connectDB();
connectCloudinary();
// middlewares
app.use(express.json())
app.use(cors())

// api endpoints
app.use('/api/user', userRouter);
app.use('/api/product', productRouter);
app.use('/api/cart', cartRouter);
app.use('/api/order', orderRouter);
app.get('/', (req, res) => {
    res.send("API working")
})

app.listen(port, ()=> console.log('Server started on port: ' + port)); */


import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './config/mongodb.js';
import connectCloudinary from './config/cloudinary.js';
import userRouter from './routes/userRoute.js';
import productRouter from './routes/productRoute.js';
import cartRouter from './routes/cartRoute.js';
import orderRouter from './routes/orderRoute.js';

// ===== App Config =====
const app = express();
const port = process.env.PORT || 4000;

// ===== Connect to DB & Cloudinary =====
connectDB();
connectCloudinary();

// ===== Middlewares =====
app.use(express.json());

// Configure CORS for your S3 frontends and local dev
app.use(cors({
  origin: [
    'http://localhost:5173', // local dev (Vite default)
    'http://mern-frontend-12345.s3-website-us-east-1.amazonaws.com', // your frontend bucket
    'http://mern-admin-12345.s3-website-us-east-1.amazonaws.com',    // your admin bucket
    'https://mern-frontend-12345.s3-website-us-east-1.amazonaws.com',
    'https://mern-admin-12345.s3-website-us-east-1.amazonaws.com',
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: true,
}));

// ===== Routes =====
app.use('/api/user', userRouter);
app.use('/api/product', productRouter);
app.use('/api/cart', cartRouter);
app.use('/api/order', orderRouter);

app.get('/', (req, res) => {
  res.send('✅ API is running successfully on Elastic Beanstalk!');
});

// ===== Error handling =====
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// ===== Start Server =====
app.listen(port, () => {
  console.log(`🚀 Server started on port ${port}`);
});
