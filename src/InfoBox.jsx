import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import "./InfoBox.css";

export default function InfoBox({WeatherData}) {
  let rainyImg = "https://images.unsplash.com/photo-1519692933481-e162a57d6721?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  let coldImg = "https://images.unsplash.com/photo-1457269449834-928af64c684d?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  let hotImg = "https://images.unsplash.com/uploads/14121010130570e22bcdf/e1730efe?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzJ8fHN1bW1lcnxlbnwwfHwwfHx8MA%3D%3D";

  return (
    <div className="weatherBox">
      <Card sx={{ maxWidth: 345 }} className="weatherCard">
        <CardMedia
          sx={{ height: 140 }}
          image= {WeatherData.temp>=30? hotImg: WeatherData.humidity > 80? rainyImg : coldImg }
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {WeatherData.name} &nbsp;
            {WeatherData.temp>15? <i className="fa-solid fa-temperature-high"></i>: WeatherData.humidity>80? <i className="fa-solid fa-cloud-rain"></i>: <i className="fa-solid fa-snowflake"></i>} <br />

          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "text.secondary" }}
            className="weather-card-desc"
            component={"span"}
          >
          Temperature: {WeatherData.temp} &deg;C <br />
          Min temp: {WeatherData.tempMin} &deg;C <br />
          Max temp: {WeatherData.tempMax} &deg;C <br />
          Humidity: {WeatherData.humidity} <br />
          Feels Like: {WeatherData.feelsLike} <br />
          <b>Weather is Like '{WeatherData.description}' today.</b>

          </Typography>
        </CardContent>
      </Card>
    </div>
  );
}
