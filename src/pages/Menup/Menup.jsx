import * as React from 'react';
import { styled } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import Header from '../../compo/Header';
// @ts-ignore
import { cardData } from './cardData';
import Menu1 from './menu1';
import { Box, Stack } from '@mui/material';
import { useForm } from "react-hook-form"
//ajoute carousel
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import './style.css';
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



const Menup = () => {
  const [expanded, setExpanded] = React.useState(false);

  // @ts-ignore
  const handleExpandClick = () => {
    setExpanded(!expanded);
  };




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

    <div>
    <Box >
        <Header title={"MENU"} subtitle={"menu"} />
    </Box>

      <Stack sx={{ margin: 2,ml:"-70px" }} direction={'column'}>
        <Menu1 name={"Breakfast"} />
        <div className="carousel" style={{ marginTop: '-70px', marginLeft: "0px" }}>
          <CardContainer cardData={cardData} />
        </div>
      </Stack >

      <Stack sx={{ margin: 2, marginTop: '-240px',ml:"-70px"  }} direction={'column'}>
        <Menu1 name={"Lunch"} />
        <div className="carousel" style={{ marginTop: '-70px', marginLeft: "0px" }}>
          <CardContainer cardData={cardData} />
        </div>
      </Stack >

      <Stack sx={{ margin: 2, marginTop: '-240px',ml:"-70px"  }} direction={'column'}>
        <Menu1 name={"Dinner"} />
        <div className="carousel" style={{ marginTop: '-70px', marginLeft: "0px" }}>
          <CardContainer cardData={cardData} />
        </div>
      </Stack >

    </div >

  );
}

export default Menup;
