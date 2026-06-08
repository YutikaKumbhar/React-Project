import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";

export default function InfoBox() {
    const Image_URL = "https://media.istockphoto.com/id/2193916242/photo/misty-foggy-colorful-sunset-over-central-south-mumbai-where-tall-high-rises-and-towers-are.webp?a=1&b=1&s=612x612&w=0&k=20&c=f8_R9vxIr5FaIWBIyJYNdZNpd9p0jEXJwb1pJeyJvGI=";

    let info = {
        city: "Mumbai",
        feelsLike: 39.02,
        humidity: 9,
        temp: 42.29,
        tempMax: 42.29,
        tempMin: 42.29,
        weather: "clear sky"
    };
    
    return (
        <div className="InfoBox">
            <h3>Weather Information - {info.weather}</h3>

        <div className="CardContainer">
            <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        component="img"
        alt="green iguana"
        height="140"
        image={Image_URL}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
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