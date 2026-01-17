import { useState } from "react";
import Infobox from "./Infobox";
import Searchbox from "./Searchbox";
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';

export default function WeatherApp() {
    let [error, setError] = useState(false);
    const [weatherInfo, setWeatherInfo] = useState({
        city: "Delhi",
        description: "haze",
        feelsLike: 26.01,
        humidity: 36,
        temp: 26.01,
        tempMax: 26.01,
        tempMin: 26.01
    });
    let updateErr = (err) => {
        if (err === true) {
            setError(true);
        }
    }
    let updateInfo = (result) => {

        setWeatherInfo(result);

    }

    let handleClose=()=>{
        setError(false);
    }

    return (
        <div style={{ textAlign: "center" }}>
            {error ? <Alert severity="error" onClose={handleClose}>
                City not found
            </Alert> : ""}
            <h2>Weather App</h2>
            <Searchbox updateInfo={updateInfo} updateErr={updateErr} />
            <Infobox info={weatherInfo} />
        </div>
    )
}