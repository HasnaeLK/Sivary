
import Slider from "react-slick";
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import UpdateIcon from '@mui/icons-material/Update';
import EuroSymbolOutlinedIcon from '@mui/icons-material/EuroSymbolOutlined';
import Collapse from '@mui/material/Collapse';
import "./Slider.css";



//fonctionnement icon update

function handleClick(id) {

  // Your click event handling code here, using the id parameter
  console.log(`IconButton with ID ${id} was clicked`);
}



const CardContainer = ({ cardData }) => {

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
    <Slider {...settings}  className="slider-container">
      {cardData.map((card, index) => (
        <Card key={index} sx={{ maxWidth: 345,height: "410px" }}>
          
          <CardMedia component="img" height="160" image={card.image} alt="Product" />
          <CardContent>
          <Typography variant="body1" >{card.title}</Typography>
            <Typography variant="body2" color="text.secondary">
              {card.content}
            </Typography>
          </CardContent>

          <CardActions disableSpacing>
            <EuroSymbolOutlinedIcon />
            <Typography sx={{ flex: 1 }}>{card.prix}</Typography>
            <IconButton aria-label="delete">
              <DeleteIcon />
            </IconButton>
            <IconButton onClick={() => handleClick(card.id)} aria-label="delete">
              <UpdateIcon />
            </IconButton>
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
