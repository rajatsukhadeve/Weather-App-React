import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./Searchbox.css";
import { useState } from 'react';

export default function Searchbox({ updateInfo, updateErr }) {
    let [city, setCity] = useState("");

    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "bd1e8faae9d9f0b4d5afac3651e19778";

    let getWeatherInfo = async () => {
        try {
            let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
            let data = await response.json();
            console.log(data);
            let result = {
                city: data.name,
                temp: data.main.temp,
                tempMin: data.main.temp_min,
                tempMax: data.main.temp_max,
                feelsLike: data.main.feels_like,
                humidity: data.main.humidity,
                description: data.weather[0].description
            };
            console.log(result);
            return result;
        } catch (err) {
            throw err;
        }
    }

    let handleSearch = (event) => {
        setCity(event.target.value);
    }

    let handleSubmit = async (event) => {
        try {
            event.preventDefault();
            console.log(city);
            let result = await getWeatherInfo();
            updateInfo(result);
            setCity("");
        } catch (err) {
            updateErr(true);
            setCity("");
        }

    }


    return (
        <div className='searchBox'>
            <form onSubmit={handleSubmit}>
                <TextField id="city" label="City Name" variant="outlined" value={city} onChange={handleSearch} required />
                <br></br>
                <br></br>
                <Button variant="contained" type='submit'>Search</Button>
            </form>

        </div>
    )
}