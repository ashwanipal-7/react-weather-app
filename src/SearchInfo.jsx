import { useState } from "react";
import "./SearchInfo.css";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

export default function SearchInfo({ updateInfo }) {
  let [City, setCity] = useState("");
  let [Error, setError] = useState(false);

  let WEATHER_API = "https://api.openweathermap.org/data/2.5/weather";
  let API_KEY = "45fc3bb2f361119099bb8ad534881a18";
  let geocoding_url = "http://api.openweathermap.org/geo/1.0/direct";

  let searchHandler = (event) => {
    setCity(event.target.value);
  };

  let weatherInfo = async () => {
    try {
      let cityCoordinates = await fetch(
        `${geocoding_url}?q=${City}&limit=1&appid=${API_KEY}`
      );
      let coordinates = await cityCoordinates.json();
      let lat = coordinates[0].lat;
      let long = coordinates[0].lon;

      let weatherRes = await fetch(
        `${WEATHER_API}?lat=${lat}&lon=${long}&appid=${API_KEY}&units=metric`
      );
      let weatherData = await weatherRes.json();
      return weatherData;
    } catch (err) {
      throw err;
    }
  };

  let formSubmit = async (event) => {
    try {
      event.preventDefault();
      setCity("");

      let weatherRes = await weatherInfo();
      console.log(weatherRes);
      updateInfo(weatherRes);
    } catch (err) {
      setError(true);
    }
  };

  return (
    <div className="searchBox">
      <p style={{ color: "#000", margin: "5px",  fontSize: "1.35rem" }}>Search city</p>
      <form className="searchForm" onSubmit={formSubmit}>
        <TextField
          onChange={searchHandler}
          value={City}
          id="outlined-basic"
          label="City"
          variant="outlined"
        />{" "}
        <br /> <br />
        <Button variant="contained" className="SearchBtn" type="submit" size="small">
          Search
        </Button>{" "}
        <br />
        {Error && (
          <p className="errorMsg">
            Undefined search place, Make sure, Your location is correct.
          </p>
        )}
      </form>
    </div>
  );
}
