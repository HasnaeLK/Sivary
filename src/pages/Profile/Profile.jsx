
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import { Alert, Avatar, Button, FormControl, InputLabel, MenuItem, Rating, Select, Snackbar, Stack } from '@mui/material';
import { useForm } from "react-hook-form"
import React from 'react';
import Header from '../../compo/Header';
import UpdateIcon from '@mui/icons-material/Update';
import { Link } from 'react-router-dom';
import VpnKeyOutlinedIcon from '@mui/icons-material/VpnKeyOutlined';
import ChangeAvatar from '../../compo/ChangeAvatar';
const regEmail = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
const regPhone = /^0[1-9]\d{8}$/;
const timeRegex = /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/;

const Profile = () => {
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
  const user = JSON.parse(localStorage.getItem("user"));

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
      <Header title={"PPOFILE"} subtitle={"profile"} isProfile="true" />
      <ChangeAvatar img={'https://media-cdn.tripadvisor.com/media/photo-s/19/3b/90/65/a-place-full-of-charm.jpg'}/>
      {/* Rating pour la satisfaction */}
      <Rating name="profile-satisfaction" value={3} readOnly sx={{ mx: 5,mt:3}} />
      <Stack sx={{ gap: 2 }} direction={"row"}>

        <TextField
          {...register("firstName", { required: true, minLength: 3 })}
          error={errors.firstName}
          label="Name"
          variant="filled"
          sx={{ flex: 1 }}
          helperText={errors.firstName ? "Incorrect entry & min 3 characters." : null}
          defaultValue={user.name}
        />
        <TextField {...register("adress", { required: true, minLength: 3 })} error={errors.adress} label="Address" variant="filled" sx={{ flex: 1 }} helperText={errors.adress ? "Incorrect entry & min 3 character." : null}/*defaultValue={user.email}*/ />
        <TextField {...register("City", { required: true, minLength: 3 })} error={errors.City} label="City" variant="filled" sx={{ flex: 1 }} helperText={errors.City ? "Incorrect entry & min 3 character." : null} /*defaultValue={user.email}*/ />


      </Stack >
      <TextField {...register("description", { required: true, minLength: 10 })} error={errors.description} helperText={errors.description ? "Incorrect entry & min 10 character." : null} label="Description" variant="filled" /*defaultValue={user.email}*/ />
      <Stack sx={{ gap: 2 }} direction={"row"}>
        <TextField  {...register("email", { pattern: regEmail, required: true })} error={errors.email} helperText={errors.email ? "Incorrect entry & email valide." : null} label="Email" variant="filled" sx={{ flex: 1 }} defaultValue={user.email} />
        <Link to="/home/home/changepassword"> {/* Remplacez "/changepassword" par l'URL souhaitée */}
          <Button
            endIcon={<VpnKeyOutlinedIcon />}
            color="success"
            variant="outlined"
            sx={{ height: "55px" }}
          >
            Change Password
          </Button>
        </Link>
      </Stack>

      <Stack sx={{ gap: 2 }} direction={"row"}>
        <TextField {...register("phone", { pattern: regPhone, required: true })} error={errors.phone} helperText={errors.phone ? "Incorrect entry & nbr phone et invalide." : null} label="Phone number" variant="filled" sx={{ flex: 1 }} />
        <TextField
          {...register("openingHours", { required: true, pattern: timeRegex })}
          error={errors.openingHours}
          helperText={errors.openingHours ? "Heures d'ouverture incorrectes." : null}
          label="Opening hours"
          variant="filled"
          sx={{ flex: 1 }}
          defaultValue="09:00"
        />
        <TextField
          {...register("closingHours", { required: true, pattern: timeRegex })}
          error={errors.closingHours}
          helperText={errors.closingHours ? "Heures de fermeture incorrectes." : null}
          label="Closing hours"
          variant="filled"
          sx={{ flex: 1 }}
          defaultValue="23:30"
        />
        <FormControl sx={{ flex: 1 }} >
          <InputLabel id="demo-simple-select-label">Statut</InputLabel>
          <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            label="Status"
          >
            <MenuItem>Ouvert</MenuItem>
            <MenuItem>ferme</MenuItem>
          </Select>
        </FormControl>
      </Stack>

      <TextField {...register("site", { required: true, minLength: 7 })} error={errors.site} helperText={errors.site ? "Incorrect entry & min 7 character." : null} id="filled-basic" label="Website" variant="filled" />
      <Box sx={{ textAlign: "right" }} >
        {/* Bouton pour enregistrer les valeurs */}
        <Button endIcon={<UpdateIcon />} type="submit" variant="contained" >
          Update
        </Button >
        <Snackbar anchorOrigin={{ vertical: "top", horizontal: "right" }} open={open} autoHideDuration={6000} onClose={handleClose}>
          <Alert onClose={handleClose} severity="success" sx={{ width: '100%' }}>
            Updates are saved and recorded!
          </Alert>
        </Snackbar>
      </Box >

    </Box>
  );
}

export default Profile;
