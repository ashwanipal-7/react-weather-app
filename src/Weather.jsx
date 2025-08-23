import { useState } from "react";
import SearchInfo from "./SearchInfo.jsx";
import InfoBox from "./InfoBox.jsx";

export default function Weather() {
  let [WeatherInfo, setWeatherInfo] = useState({
    name: "Delhi",
    temp: "35",
    temMin: "10",
    temMax: "40",
    humidity: "85",
    feelsLike: "good cloudy",
    description: "cludy",
  });

  let updateInfo = (info) => {
    setWeatherInfo((currInfo) => {
      return {
        ...currInfo,
        name: info.name,
        temp: info.main.temp,
        tempMin: info.main.temp_min,
        tempMax: info.main.temp_max,
        humidity: info.main.humidity,
        feelsLike: info.main.feels_like,
        description: info.weather[0].description,
      };
    });
  };
  console.log(WeatherInfo);
  return (
    <>
      <SearchInfo updateInfo={updateInfo} />
      <InfoBox WeatherData={WeatherInfo} />
    </>
  );
}
