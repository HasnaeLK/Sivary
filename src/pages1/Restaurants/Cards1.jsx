import { CardHeader, Rating, Typography } from "@mui/material";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import LocalPhoneOutlinedIcon from "@mui/icons-material/LocalPhoneOutlined";
import HourglassTopOutlinedIcon from "@mui/icons-material/HourglassTopOutlined";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import "./Slider.css";
import Collapse from '@mui/material/Collapse';

const Cards1 = ({ cardData,link }) => {
  const settings = {
    className: "center",
    infinite: true,
    centerPadding: "60px",
    slidesToShow: 4, // Change this value to 5
    swipeToSlide: true,
    afterChange: function (index) {
      console.log(
        `Slider Changed to: ${index + 3}, background: #222; color: #bada55`
      );

    },

  };
  return (

    <div>
      <Slider {...settings} className="slider-container">
      {cardData.map((card, index) => (
        <Card
          key={index}
          sx={{
            maxWidth: 345,
            marginTop: "4vh",
            boxShadow: "5px 8px 11px rgba(0, 0, 0, 0.2)",
            borderRadius: "10px",
          }}
        >
          <Link to={link} style={{ textDecoration: "none", color: "inherit" }}>
           
            

            <CardMedia component="img" height="194" image={card.imageUrl} />

            <CardContent>
              <LocationOnOutlinedIcon /> {card.location}
              <br />
              <LocalPhoneOutlinedIcon /> {card.phoneNumber}
              <br />
              <HourglassTopOutlinedIcon /> {card.hours}
              <hr />
            <Typography variant="body1" > {card.title}</Typography>
              
              <Typography variant="body2" color="text.secondary">
                {card.description}
              </Typography>
            </CardContent>
            

            <CardActions disableSpacing>
              <Rating name="profile-satisfaction" value={card.rating} readOnly sx={{ mx: 5 }} />
            </CardActions>
            <Collapse timeout="auto" unmountOnExit>
            <CardContent>
              {/* Additional content for the expanded view */}
            </CardContent>
          </Collapse>
          
          </Link>
        </Card>
      ))}
        </Slider >
    </div>
   
  );
};


export default Cards1;
