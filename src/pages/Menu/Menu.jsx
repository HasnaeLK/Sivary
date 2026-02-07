import * as React from 'react';
import { useRef } from 'react';
import { styled } from '@mui/material/styles';

import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';


import Header from '../../compo/Header';
// @ts-ignore
import { cardData } from './cardData';

import Menu1 from './menu1';
import { Alert, Box, Button, Snackbar, Stack, TextField } from '@mui/material';

import UpdateIcon from '@mui/icons-material/Update';
import { useForm } from "react-hook-form"

import AddCircleOutlineOutlinedIcon from '@mui/icons-material/AddCircleOutlineOutlined';

//ajoute carousel
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import './style.css';
import CardContainer from './CardContainer';
import Pictureplat from './Pictureplat';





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



const Menu = () => {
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
  ///////////////
  const nameRef = useRef(null);

  const handleButtonClick = () => {
    if (nameRef.current) {
      
      nameRef.current.value="hhhhhhhh"
      const nameValue = nameRef.current.value;
      console.log("Value of 'Name' field:", nameValue);
    }
  };
  ////////////////




  return (
    
      <div>
      <Header title={"MENU"} subtitle={"menu"} />


      
  
        <Box
          onSubmit={handleSubmit(onSubmit)}
          component="form"
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 3,
            width:"90vw"
          }}
          noValidate
          autoComplete="off"
      
        >
      
      
          
            <Box sx={{ display: "flex", gap: 4 }}>
              <Pictureplat/>
              <Stack sx={{ gap: 2 ,flex:1  }} direction={"column"}>
              <Stack sx={{ gap: 2 }} direction={"row"}>
                
                <TextField inputRef={nameRef} {...register("Name", { required: true, minLength: 3 })} error={errors.tName} label="Meal Name" variant="filled" sx={{ flex: 1 }} helperText={errors.Name ? "Incorrect entry & min 3 character." : null} />
                <TextField {...register("Prix", { required: true, minLength: 3 })} error={errors.Prix} label="Prix" variant="filled" sx={{ flex: 1 }} helperText={errors.Prix ? "Incorrect entry ." : null} />
              </Stack>
              
              <TextField {...register("description", { required: true, minLength: 10 })} error={errors.description} helperText={errors.description ? "Incorrect entry & min 10 character." : null} label="description" variant="filled" />
              <TextField {...register("Type", { required: true, minLength: 3 })} error={errors.Type} label="Category" variant="filled" sx={{ flex: 1 }} helperText={errors.Type ? "Incorrect entry & min 3 character." : null} />
              </Stack>
            </Box >
      
          <Stack sx={{ gap: 1 }} direction={"row"} >
            <Box sx={{ textAlign: "right" ,ml: '83%' }} >
              {/* Bouton pour enregistrer les valeurs */}
              <Button onClick={handleButtonClick} endIcon={<UpdateIcon />} type="submit" variant="contained" >
                Update
              </Button >
              <Snackbar anchorOrigin={{ vertical: "top", horizontal: "right" }} open={open} autoHideDuration={6000} onClose={handleClose}>
                <Alert onClose={handleClose} severity="success" sx={{ width: '100%' }}>
                  Updates are saved and recorded!
                </Alert>
              </Snackbar>
            </Box>
            <Box sx={{ textAlign: "right" }} >
              <Button endIcon={<AddCircleOutlineOutlinedIcon />} type="submit" variant="contained" >
                Create
              </Button >
              <Snackbar anchorOrigin={{ vertical: "top", horizontal: "right" }} open={open} autoHideDuration={6000} onClose={handleClose}>
                <Alert onClose={handleClose} severity="success" sx={{ width: '100%' }}>
                  Success create !
                </Alert>
              </Snackbar>
            </Box >
          </Stack>
      
        </Box>
  



      <Stack sx={{ margin:'1%' ,}} direction={'column'}>
        <Menu1 name={"Breakfast"} />
        <div className="carousel" style={{ marginTop: '-70px',marginLeft:"-60px" }}>
        <CardContainer cardData={cardData} />
        </div>
      </Stack >
      
      <Stack sx={{ margin:'1%' ,marginTop: '-250px'}} direction={'column'}>
        <Menu1 name={"Lunch"} />
        <div className="carousel" style={{ marginTop: '-70px',marginLeft:"-60px" }}>
        <CardContainer cardData={cardData}  />
        </div>
      </Stack >
      
      <Stack sx={{margin:'1%' ,marginTop: '-250px'}} direction={'column'}>
        <Menu1 name={"Dinner"} />
        <div className="carousel" style={{marginTop: '-70px',marginLeft:"-60px" }}>
        <CardContainer cardData={cardData} />
        </div>
      </Stack >

    </div >
  
  );
}

export default Menu;
