import { Box, Stack } from "@mui/material";
import * as React from 'react';
import { styled } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
// @ts-ignore
import { cardData } from '../../../pages/Menup/cardData';
import { useForm } from "react-hook-form"
//ajoute carousel
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import '../../../pages/Menup/style.css';
import CardContainer from './CardContainer';





// @ts-ignore
const ExpandMore = styled((props) => {
  const { expand, ...other } = props;
  return <IconButton {...other} />;
})(({ theme, expand }) => ({
  transform: !expand ? 'rotate(0deg)' : 'rotate(180deg)',
  marginLeft: 'auto',
  transition: theme.transitions.create('transform', {
    duration: theme.transitions.duration.shortest,
  }),
}));




const Menurestaurant = () => {
  const [expanded, setExpanded] = React.useState(false);

  




  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm()
  {/* changer console par un fontion api permet d'enregistrer les mise a jours */ }
  const onSubmit = () => handleClick();
  const [open, setOpen] = React.useState(false);
  const handleClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }

    setOpen(false);
  };
  const handleClick = () => {
    setOpen(true);
  };



  return (
    <div >
      <Box sx={{height:"20vh" }}>
        <Stack sx={{ margin: 1, gap: 2, marginTop: 2 }} direction={'row'}>
        <Stack sx={{ margin: 2,ml:"-70px" }} direction={'column'}>
        
        <div className="carousel" style={{ marginTop: '-100px', marginLeft: "0px" }}>
          <CardContainer cardData={cardData} />
        </div>
      </Stack >
        </Stack>
      </Box>
    </div>
  );
}

export default Menurestaurant;
