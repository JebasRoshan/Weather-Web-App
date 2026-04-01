import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { fileURLToPath } from 'url';
import { dirname, parse } from 'path';
const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config();
const apiKey = process.env.WEATHER_API_KEY;
const PORT = process.env.PORT || 3000;

// middlewares
app.use(cors({origin: "http://localhost:5173"}));
app.use(express.json());

async function fetcher(city){
    const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    if(!res.ok && res.statusText == 'Not Found'){
        return 'This is not a valid City or Country';
    }
    const result = await res.json();
    return result;
}

app.post('/search', async (req, res)=> {
    const {cityToSearch} = req.body;
    const result = await fetcher(cityToSearch);

    res.json(result);
})

app.listen(PORT, ()=> {
    console.log(`server running on http://localhost:${PORT}`);
})