
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import { Alert, Avatar, Button, Snackbar, Stack, Typography } from '@mui/material';
import { useForm } from "react-hook-form"
import React from 'react';
import Header from '../../compo/Header';
import UpdateIcon from '@mui/icons-material/Update';
import ChangeAvatar from '../../compo/ChangeAvatar';

import { Link } from 'react-router-dom';
import VpnKeyOutlinedIcon from '@mui/icons-material/VpnKeyOutlined';
const regEmail = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
const Profilep = () => {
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
    <Box
      onSubmit={handleSubmit(onSubmit)}
      component="form"
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 3
      }}
      noValidate
      autoComplete="off"
    >
      <Header title={"PPOFILE"} subtitle={"your profile"} isProfile="true" />
      <ChangeAvatar img={'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScB7_sG70YM4np7grbxXGoKbpG9Uwka8c_q6yudGaO_fHG3P_R3dUX0rHwPiMgAaYQfQA&usqp=CAU'}/>
    
      <Typography sx={{mx:7,mt:2}}>17-09-2023</Typography>
      <Stack sx={{ gap: 2 }} direction={"row"}>

        <TextField {...register("firstName", { required: true, minLength: 3 })} error={errors.firstName} label="Firstname" variant="filled" sx={{ flex: 1 }} helperText={errors.firstName ? "Incorrect entry & min 3 character." : null} />
        <TextField {...register("LastName", { required: true, minLength: 3 })} error={errors.LastName} label="LastName" variant="filled" sx={{ flex: 1 }} helperText={errors.LastName ? "Incorrect entry & min 3 character." : null} />
        
      </Stack >
      <Stack sx={{ gap: 2 }} direction={"row"}>
      <TextField  {...register("email", { pattern: regEmail, required: true })} error={errors.email} helperText={errors.email ? "Incorrect entry & email valide." : null} label="Email" variant="filled" sx={{ flex: 1 }} />
      <Link to="/home/home/changepassword"> {/* Remplacez "/changepassword" par l'URL souhaitée */}
      <Button
        endIcon={<VpnKeyOutlinedIcon />}
        color="success"
        variant="outlined"
        sx={{height:"55px"}}
      >
        Change Password
      </Button>
    </Link>
      </Stack>
      
      <Box sx={{ textAlign: "right" }} >
        {/* Bouton pour enregistrer les valeurs */}
        <Button endIcon={<UpdateIcon/>} type="submit" variant="contained" >
          Update
        </Button >
        <Snackbar anchorOrigin={{ vertical: "top", horizontal: "right" }} open={open} autoHideDuration={6000} onClose={handleClose}>
          <Alert onClose={handleClose} severity="success" sx={{ width: '100%' }}>
            Updates are saved!
          </Alert>
        </Snackbar>
        
      </Box >

      

    </Box>
  );
}

export default Profilep;

