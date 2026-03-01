import { useState } from "react";
import axios from "axios";

export default Weather;

function Weather() {

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState("");
  const [temperature, setTemperature] = useState("");
  const [description, setDescription] = useState("");

  function handlecity(event) {
    setCity(event.target.value);
  }   

  function getWeather() {
    let weatherData = axios(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=1cf529c30e565c512594b0c56469d63f`
    );

    weatherData.then(function (success) {
      console.log(success);
      setWeather(success.data.weather[0].main);
      setTemperature(success.data.main.temp);
      setDescription(success.data.weather[0].description); 
    });
  }

  return (
    <div className="card">
      <h2>Weather Report</h2>
      <p>I can give you a weather report about your city !</p>

      <input
        onChange={handlecity}
        type="text"
        id="cityInput"
        placeholder="Enter your City Name"
      />

      <button onClick={getWeather}>Get Report</button>

      <div id="result">
        <p><b>Weather:</b> {weather}</p>
        <p><b>Temperature:</b> {temperature}°C</p>
        <p><b>Description:</b> {description}</p>
      </div>
    </div>
  );
}