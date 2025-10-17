import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css"; 
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';


export default function InfoBox({info}) {
    const INIT_URL = "https://images.unsplash.com/photo-1641970304088-2b016b4a883b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1674";
   
    const HOT_URl="https://media.istockphoto.com/id/2163514261/photo/boy-drinking-water-from-a-bottle-on-a-sunny-hot-day.jpg?s=1024x1024&w=is&k=20&c=NH9bVizCOGEfAcfszsOJog7DvgoM6z2srm_EpsU_V2s=";
    const COLD_URL="https://images.unsplash.com/photo-1519944159858-806d435dc86b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y29sZHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=900";
    const RAIN_URl="https://images.unsplash.com/photo-1605035015406-54c130d0bf89?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cmFpbnl8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=900";
    
    
  
    return (
    <div className="InfoBox">
      <div className='cardContainer'>
      <Card sx={{ maxWidth: 345 }}>
        <CardMedia
          sx={{ height: 140 }}
          image={info.humidity > 80 ? RAIN_URl : info.temp > 15 ? HOT_URl : COLD_URL}
          title="green iguana"
        />
        <CardContent>
          {info.humidity > 80 ? <ThunderstormIcon/> : info.temp > 15 ? <SunnyIcon/> : <AcUnitIcon/>}
          
          <Typography gutterBottom variant="h5" component="div">
            {info.city}
          </Typography>
          <Typography variant="body2"  color= "text.secondary"  component={"span"}>
            <div>Temperature = {info.temp}&deg;C</div>
            <p>Humidity ={info.humidity}</p>
            <p>Min Temp = {info.tempMin}&deg;C</p>
            <p>Max Temp = {info.tempMax}&deg;C</p>
            <p>The weather is described as <i>haze</i> and feels like {info.feelslike}&deg;C</p>
          </Typography>
        </CardContent>
       
      </Card>
      </div>
    </div>
  );
}
