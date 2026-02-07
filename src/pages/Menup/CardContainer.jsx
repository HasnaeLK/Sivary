
import Slider from "react-slick";
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';

import EuroSymbolOutlinedIcon from '@mui/icons-material/EuroSymbolOutlined';
import Collapse from '@mui/material/Collapse';
import "./Slider.css";

import { Avatar, Stack } from "@mui/material";
import { red } from "@mui/material/colors";
import { Link } from "react-router-dom";


const CardContainer = ({cardData}) => {
  
  const settings = {
    className: "center",
    infinite: true,
    centerPadding: "60px",
    slidesToShow: 5, // Change this value to 5
    swipeToSlide: true,
    afterChange: function (index) {
      console.log(
        `Slider Changed to: ${index + 3}, background: #222; color: #bada55`
      );
    
    },
   
  };

  return (
    <Slider {...settings} className="slider-container">
      {cardData.map((card, index) => (
        
        <Card key={index} sx={{ maxWidth: 345 }}>
          <CardContent sx={{ margin: "-5px 10px -5px 0"}}>
          <Link to={"PRofileRestaurant"} style={{ textDecoration: "none", color: "inherit" }}>
          <Stack sx={{ display: 'flex', alignItems: 'center' ,justifyContent: 'space-between',}} direction={'row'}>
          
            <Avatar sx={{ bgcolor: red[500] }} aria-label="recipe" >R</Avatar>
              <Typography sx={{ flex: 1 }}>
              {card.title}
              </Typography>
             
          </Stack>
          </Link>
          </CardContent>
          <CardMedia component="img" height="130" image={card.image} alt="Product" />
          <CardContent>
            <Typography variant="body2" color="text.secondary">
              {card.content}
            </Typography>
          </CardContent>

          <CardActions disableSpacing>
            <EuroSymbolOutlinedIcon />
            <Typography sx={{ flex: 1 }}>{card.prix}</Typography>
            
          </CardActions>

          <Collapse timeout="auto" unmountOnExit>
            <CardContent>
              {/* Additional content for the expanded view */}
            </CardContent>
          </Collapse>
        </Card>
     
      ))}
    </Slider>
  );
};

export default CardContainer;
