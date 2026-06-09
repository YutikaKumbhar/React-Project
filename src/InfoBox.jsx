import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";
import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SunnyIcon from '@mui/icons-material/Sunny';


export default function InfoBox({ info }) {
    const Image_URL = "https://media.istockphoto.com/id/2193916242/photo/misty-foggy-colorful-sunset-over-central-south-mumbai-where-tall-high-rises-and-towers-are.webp?a=1&b=1&s=612x612&w=0&k=20&c=f8_R9vxIr5FaIWBIyJYNdZNpd9p0jEXJwb1pJeyJvGI=";
    
    let HOT_URL = "https://media.istockphoto.com/id/1137759901/photo/summer-hot-weather-season-high-temperature-thermometer-with-city-view.webp?a=1&b=1&s=612x612&w=0&k=20&c=mTWF-uHN6hawvdK0rvqiWAYt5Y8E7u_i3N0XTlRRo_Q=";
    let COLD_URL = "https://images.unsplash.com/photo-1519944159858-806d435dc86b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Y29sZHxlbnwwfHwwfHx8MA%3D%3D";
    let RAIN_URL = "https://images.unsplash.com/photo-1519692933481-e162a57d6721?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cmFpbnxlbnwwfHwwfHx8MA%3D%3D";

    return (
        <div className="InfoBox">
            <h2><i>{info.weather}</i></h2>

        <div className="CardContainer">
            <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        component="img"
        alt="weather image"
        height="140"
        image={
            // Show the generic Image_URL on initial mount / refresh when `info` is empty/undefined.
            (!info || Object.keys(info).length === 0)
                ? Image_URL
                : (info.humidity > 80 ? RAIN_URL : info.temp > 15 ? HOT_URL : COLD_URL)
        }
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city} {
            info.humidity > 80 ? <ThunderstormIcon /> : info.temp > 15 ? <SunnyIcon /> : <AcUnitIcon />
        }
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Temperature: {info.temp}°C
            <br></br>
            Humidity: {info.humidity}%
            <br></br>
            Min Temp: {info.tempMin}°C
            <br></br>
            Max Temp: {info.tempMax}°C
            <br></br>
            The weather is currently <i>{info.weather}</i> and it feels like {info.feelsLike}°C.

        </Typography>
      </CardContent>
    </Card>
    </div>
        </div>
    );
};