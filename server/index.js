import express from 'express';
// import dotenv from 'dotenv';
import cors from 'cors';

// dotenv.config();

const app = express();

const weatherApiKey = process.env.WEATHER_API_KEY;
const unsplashKey = process.env.UNSPLASH_ACCESS_KEY;
const PORT = process.env.PORT || 3000;

// Middlewares
// Middlewares
app.use(cors({
    origin: "https://1r92x2px-5173.inc1.devtunnels.ms",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());
app.use(express.json());
app.set('trust proxy', 1);

// Fetch weather information
async function fetcher(city) {
    const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${weatherApiKey}&units=metric`
    );

    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            result.message || 'Unable to fetch weather data'
        );
    }

    return result;
}

// Fetch city image from Unsplash
async function fetchUnsplash(city) {
    const response = await fetch(
        `https://api.unsplash.com/search/photos?query=${encodeURIComponent(city + " city")}&per_page=1&orientation=landscape`,
        {
            headers: {
                Authorization: `Client-ID ${unsplashKey}`
            }
        }
    );

    if (!response.ok) {
        throw new Error('Unsplash API request failed');
    }

    const data = await response.json();

    if (!data.results.length) {
        return null;
    }

    const photo = data.results[0];

    return {
        image: photo.urls.regular,
        photographer: photo.user.name,
        photographerUrl: photo.user.links.html,
        photoUrl: photo.links.html
    };
}

// ------ Route Endpoints ------

// User Current Location search endpoint using lat and lon

// Search endpoint
app.post('/search', async (req, res) => {
    try {
        const { cityToSearch } = req.body;

        if (!cityToSearch || !cityToSearch.trim()) {
            return res.status(400).json({
                message: 'City name required!'
            });
        }

        // Fetch weather first
        const result = await fetcher(cityToSearch.trim());

        // Image is optional; don't fail the weather request if Unsplash fails
        let cityImage = null;

        try {
            cityImage = await fetchUnsplash(cityToSearch.trim());
        } catch (imageError) {
            console.error('Image fetching error:', imageError.message);
        }

        return res.status(200).json({
            data: {
                result,
                cityImage
            }
        });

    } catch (error) {
        return res.status(400).json({
            message: error.message
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
