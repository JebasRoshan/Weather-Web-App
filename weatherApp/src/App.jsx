import { useState } from 'react';
import './App.css';

function App() {
  const [searchInput, setSearchinput] = useState('');
  const [cityName, setCityName] = useState('');
  const [countryName, setCountryName] = useState('');
  const [degree, setDegree] = useState('');
  const [humidity, setHumidity] = useState('');
  const [description, setDescription] = useState('');
  const [windspeed, setWindSpeed] = useState('');
  const [lattitude, setLattitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [error, setError] = useState('');

  const clearWeatherFields = () => {
    setCityName('');
    setCountryName('');
    setDegree('');
    setHumidity('');
    setDescription('');
    setWindSpeed('');
    setLattitude('');
    setLongitude('');
  };

  const submitSearch = async () => {
    const value = searchInput.trim();

    if (value === '') {
      setError('enter a valid city or country');
      clearWeatherFields();
      return;
    }

    try {
      setError('');

      const response = await fetch('http://localhost:3000/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cityToSearch: value })
      });

      const res = await response.json();

      if (typeof res === 'string' || !response.ok || Number(res.cod) >= 400) {
        setError(typeof res === 'string' ? res : (res.message || 'Unable to fetch weather data'));
        clearWeatherFields();
        return;
      }

      setCityName(`${res.name}, `);
      setCountryName(res.sys.country);
      setDegree(`${res.main.temp} deg C`);
      setHumidity("Humidity: "+ String(res.main.humidity));
      setDescription(res.weather[0].description);
      setWindSpeed("Wind Speed: "+ String(res.wind.speed));
      setLattitude(`Lat: ${res.coord.lat}`);
      setLongitude(`Lon: ${res.coord.lon}`);
    } catch {
      setError('Something went wrong while fetching weather data');
      clearWeatherFields();
    }
  };

  return (
    <>
      <div className='appContainer'>
        <div className='circle'></div>

        <h1>Weather App</h1>

        <div className='card'>
          <div className='searchbar'>
            <input
              type='search'
              className='cityInput'
              onChange={(e) => setSearchinput(e.currentTarget.value)}
              placeholder='enter city or country'
            />
            <button className='searchbtn' onClick={submitSearch}>Search</button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '10px', marginTop: '10%' }}>
            <div className='CityDisplay'>{cityName} {countryName}</div>
            <div className={lattitude && longitude ? 'latandlong' : null}>{lattitude} {longitude}</div>
            <div className='weatherCelsiusDisplay'>{degree}</div>
            <div className='weatherDescDisplay'>{description}</div>
            <div className='weatherHumidityDisplay'>{humidity}</div>
            <div className='windSpeedDisplay'>{windspeed}</div>
            <h2 className={error? "errorDisplay": null}>{error}</h2>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
