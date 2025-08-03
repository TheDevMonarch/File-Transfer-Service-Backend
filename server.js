import express from 'express';
import emailRoutes from './routes/emailRoutes.js';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config({
  path: './config.env'
});
const app = express();

const PORT = process.env.PORT ;

app.use(cors({
  origin: process.env.FRONTEND_URL,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));
app.use(express.json());

//send email route
app.use('/api/send', emailRoutes);

app.get('/', (req, res) => {
  res.send('Welcome to the File Transfer Service API');
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
