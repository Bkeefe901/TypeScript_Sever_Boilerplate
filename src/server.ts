// Imports
import express, {Request, Response} from 'express';
import dotenv from 'dotenv';
import globalErr from './middleware/globalError';

// Env Setup
dotenv.config();
const app = express();
const PORT = process.env.PORT || 3001;


// Middleware
app.use(express.json());

// Routes
app.get('/', (_req: Request, res: Response) => {
    res.send('Hello from the Typescript Express API!')
})

// Error Handling
app.use(globalErr);

// Listener
app.listen(PORT, () => {
    console.log(`Listening on PORT: ${PORT}`);
})