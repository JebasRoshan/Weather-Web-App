import { useEffect, useState } from 'react';
import './App.css';

function App() {
  // Date object to get user's Date and Time.
  const date = new Date();
  const [time, setTime] = useState(new Date());

  const [searchInput, setSearchinput] = useState('');
  const [cityName, setCityName] = useState('');
  const [cityImage, setImage] = useState("");
  const [countryName, setCountryName] = useState('');
  const [degree, setDegree] = useState('');
  const [humidity, setHumidity] = useState('');
  const [description, setDescription] = useState('');
  const [weatherIcon, setWeatherIcon] = useState('');
  const [windspeed, setWindSpeed] = useState('');
  const [lattitude, setLattitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [searchBtnClicked, setSearchBtnClicked] = useState(false);
  const [error, setError] = useState('');
  const [defaultHomeImage, setDefaultHomeImage] = useState('src/assets/cardImage.jpg');

  // Variables for home screen, user's location weather informations.
  const [defaultCity, setDefaultCity] = useState('');
  const [userWeatherIcon, setUserWeathericon] = useState('');
  const [userCityImage, setUserCityImage] = useState('');
  const [userCityDegree, setUserCityDegree] = useState('');
  const [userCityHumidity, setUserCityHumidity] = useState('');
  const [userCityDescription, setUserCityDescription] = useState('');
  const [userCityWindSpeed, setUserCityWindSpeed] = useState('');
  const [userCityLattitude, setUserCityLattitude] = useState('');
  const [userCityLongitude, setUserCityLongitude] = useState('');

  const getUserLocationWeatherDetails = async (city) => {

    try{
      const response = await fetch(
    'https://1r92x2px-3000.inc1.devtunnels.ms/search',
    {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ cityToSearch: city })
    }
);

const res = await response.json();

if (!response.ok) {
    throw new Error(res.message || 'Unable to fetch weather');
}

    const weather = res.data.result;
    const image = res.data.cityImage;

    setUserWeathericon(weather.weather[0].icon);
    setUserCityImage(image?.image || '');
    setUserCityDegree(`${weather.main.temp} °C`);
    setUserCityHumidity(weather.main.humidity);
    setUserCityDescription(weather.weather[0].description);
    setUserCityWindSpeed(weather.wind.speed);
    setUserCityLattitude(weather.coord.lat);
    setUserCityLongitude(weather.coord.lon);
    }
    catch(err){
      console.log(err);
    }

  }

  const clearWeatherFields = () => {
    setCityName('');
    setCountryName('');
    setDegree('');
    setHumidity('');
    setDescription('');
    setWindSpeed('');
    setLattitude('');
    setLongitude('');
    setImage('');
};

  
const getUserCity = () => {
  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const { latitude, longitude } = position.coords;

      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
        );

        if (!response.ok) {
          throw new Error('Unable to retrieve location');
        }

        const data = await response.json();

        const address = data.address;

        const city =
          address.city ||
          address.town ||
          address.village ||
          address.municipality ||
          address.county ||
          "Unknown";

        setDefaultCity(city);

        // Pass the city directly instead of depending on React state.
        getUserLocationWeatherDetails(city);

      } catch (error) {
        console.log(error);
      }
    },
    (error) => console.log(error.message)
  );
};

  
const submitSearch = async () => {
    setSearchBtnClicked(true);
    const value = searchInput.trim();

    if (value === '') {
        setError('Enter a valid city or country');
        window.alert('Enter a valid city or country');
        clearWeatherFields();
        setImage('');
        return;
    }

    try {
        setError('');

        const response = await fetch('https://1r92x2px-3000.inc1.devtunnels.ms/search', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ cityToSearch: value })
        });

        const res = await response.json();

        if (!response.ok) {
            throw new Error(res.message || 'Unable to fetch weather data');
        }

        // Extract weather and image separately
        const weather = res.data.result;
        const image = res.data.cityImage;

        setCityName(`${weather.name},`);
        setCountryName(weather.sys.country);
        setDegree(`${weather.main.temp} °C`);
        setHumidity(`Humidity: ${weather.main.humidity}`);
        setDescription(weather.weather[0].description);
        setWeatherIcon(weather.weather[0].icon);
        setWindSpeed(`Wind Speed: ${weather.wind.speed}`);
        setLattitude(`Lat: ${weather.coord.lat}`);
        setLongitude(`Lon: ${weather.coord.lon}`);

        setImage(image?.image || '');

    } catch (error) {
        setError(error.message || 'Something went wrong');
        window.alert(error);
        clearWeatherFields();
        setImage('');
    }
};

function goBackBtn(){
  window.location.reload();
}

useEffect(()=> {
  getUserCity();

  const interval = setInterval(() => {
    setTime(new Date());
  }, 1000);

  return () => clearInterval(interval);
}, []);

  return (
    <>
      <div className='appContainer'>

        <div className='card' style={{'--background-image': `url(${userCityImage ? userCityImage : defaultHomeImage})`}}>

          {cityImage && <img src={cityImage} className='searchResultImage' alt="city" />}

          {degree && <i className='fa-solid fa-circle-arrow-left go-BackBtn' onClick={goBackBtn}></i>}

          <div className={`${cityName ? 'SearchandInfoSectionAfterResultDisplayed' : 'SearchandInfoSection'}`}>

          <div className='searchbar'>
            <input
              type='search'
              className='cityInput'
              onChange={(e) => setSearchinput(e.currentTarget.value)}
              placeholder='Enter city or country'
            />
            <button className='searchbtn' onClick={submitSearch}>Search</button>
          </div>

          {/* Default Weather information for user's location */}
          {!searchBtnClicked && <div className='SuggestedLocationsTable'>

            <div className='dektopViewforSuggestedLocationsTable  mobileviewforSuggestedLocationsTable'>

            <h1>{ time.toLocaleTimeString() }</h1>
            
            <h1 className='defaultCityDisplay'>{defaultCity ? defaultCity.toUpperCase() : 'Loading Weather Details...'}</h1>

            <div style={{display:'flex'}}>
            <h1 style={{marginRight: '5px'}}>{ date.getDate() }</h1>
            <h1 style={{marginRight: '5px'}}>{ date.toLocaleDateString('en-US', { month: 'short' }) }, </h1>
            <h1>{ date.toLocaleDateString('en-US', { weekday: 'long' }) }</h1>
            </div>

            </div>

            <h1 className='userCityDegree'>{userCityDegree}</h1>

            <div className='userCityWeatherMoreDetails'>

            <h1 className='cityWindSpeed'>{userCityWindSpeed && <i className="fa-solid fa-wind"></i>}{userCityWindSpeed}</h1>

            <h1 className='cityHumidity'>{userCityHumidity && <i className="fa-solid fa-droplet"></i>} {userCityHumidity}</h1>

            <h1 className='cityDescription'>
            {userCityDescription && <i className="fa-solid fa-cloud-sun"></i> }
            {userCityDescription} </h1>

            <h1 className='cityLattitude'>{userCityLattitude && <i className="fa-solid fa-globe"></i>} {userCityLattitude}</h1>

            <h1 className='cityLongitude'>{userCityLongitude && <i className="fa-solid fa-map-location-dot"></i>} {userCityLongitude}
            </h1>

            </div>

          </div>}

          {/* search results here */}

          <div className='info'>
            
            <div className='weatherCelsiusDisplay'>
            {degree && <i className="fa-solid fa-temperature-half"></i>}
            <div className='weatherCelsiusDisplayAmount'>{degree}</div>
            </div>

            <div className='weatherSubInfo' style={{display: 'grid', gridTemplateColumns: '2fr 2fr', gridTemplateRows: '1fr 1fr 1fr', gap: '20px', textAlign: 'left'}}>

            <div>
              {cityName && <i className="fa-solid fa-location-dot"></i>}
            <div className='CityDisplay'>{cityName}{countryName}</div>
            </div>

            <div>
              {description && <i class="fa-solid fa-cloud-sun"></i>}
              <div className='descriptionDisplay'>{description}</div>
            </div>

            <div>
              {humidity && <i className="fa-solid fa-droplet"></i>}
            <div className='weatherHumidityDisplay'>{humidity}</div>
            </div>

            <div>
              {windspeed && <i className="fa-solid fa-wind"></i>}
            <div className='windSpeedDisplay'>{windspeed}</div>
            </div>

            <div>
              {lattitude && <i className="fa-solid fa-globe"></i>}
            <div className={lattitude && longitude ? 'latandlong' : null}>  {lattitude} </div>
            </div>

            <div>
              {longitude && <i className="fa-solid fa-map-location-dot"></i>}
            <div className={lattitude && longitude ? 'latandlong' : null}> {longitude}</div>
            </div>

            </div>

            {/* {error && <h2 className={error? "errorDisplay": null}> <i className="fa-solid fa-circle-exclamation"></i>{error}</h2>} */}

          </div>
          </div>

        </div>

      </div>
    </>
  );
}

export default App;