import { Box, Container, Typography } from "@mui/material";

import * as React from 'react';

import Button from '@mui/material/Button';
import Modal from '@mui/material/Modal';

import TextField from '@mui/material/TextField';
import axios from "axios";
import { useState } from "react";
import { useNavigate } from 'react-router-dom';
import Alert1 from "../topbar/alert";

//modal login
const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 500,
  bgcolor: '#d7ccc8',
  border: '1px solid #8d6e63',
  boxShadow: '0px 0px 10px #8d6e63',
  p: 2,

};

const RegisterRestaurant = () => {
  const navigate = useNavigate();
    //alert
    const [snackbarOpen1, setSnackbarOpen1] = useState(false);
    const showDangerSnackbar = () => {
      setSnackbarOpen1(true); // Utilisez la même variable d'état ici
    };

  //  const [snackbarOpen11, setSnackbarOpen11] = useState(false);
  //const showSnackbarpassword = () => {
   // setSnackbarOpen11(true);
//  };
  //modal register 
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = (event) => {
    if (event.target.id === "close-button") {
      setOpen(false);
    }
  };
  //api
  
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [image, setImage] = useState(null);
  //const [confirmPassword, setConfirmPassword] = useState('');
  const baseUrl = "https://tarmeezacademy.com/api/v1";

  const handleImageChange = (event) => {
    setImage(event.target.files[0]);
  };

  const handleSinup = async () => {
    const formData = new FormData();
    formData.append('name', name);
    formData.append('email', email);
    formData.append('username', address);
    formData.append('image', image);
    formData.append('password', password);
  
    const url = `${baseUrl}/register`;
    try {
      const response = await axios.post(url, formData);
  
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
  alert(response.data.token)
      navigate('/home');
    } catch (error) {
      localStorage.setItem("errorsingup", error.response.data.message);
      showDangerSnackbar();
    }
  };
  





  return (

<>
      <div className='shadow rounded' style={{
        display: 'grid',
        placeItems: 'center',
        height: '30vh',
        backgroundImage: 'url("data:image/jpeg;base64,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")', // Corrected image URL
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        borderRadius: '8px',
      }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <Container>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
              <Typography variant="h3" sx={{ fontFamily: "Comic Sans MS", fontWeight: "bold", color: '#3f51b5' }}>Have a restaurant?</Typography>
              <Typography variant="h3" sx={{ fontFamily: "Comic Sans MS", fontWeight: "bold", color: '#3f51b5' }}>Join our Sivary family !</Typography>
              <button className="btn btn-primary" type="button" style={{ marginTop: "30px" }} onClick={handleOpen}>Become a part of Sivary</button>
              {/* /modal sing up */}
              <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
              >
                <Box sx={style}>
  
                  <Container>
                    <Typography variant="h5" sx={{ m: "5vh", fontFamily: "Comic Sans MS", fontWeight: "bold", color: '#5d4037', mt: "9px", ml: "8vh" }}>Sing Up Of Restaurant</Typography>
                  </Container>
  
  
                  <Box
                    component="form"
                    sx={{
                      '& > :not(style)': { mt: 1, width: '100%' },
                    }}
                    noValidate
                    autoComplete="off"
                  >
                    <label style={{ display: 'block', marginBottom: '5px', color: "#5d4037" }}>Choose your profile picture :</label>
                    <input type="file" className="form-control" id="imgpost" style={{ backgroundColor: '#d7ccc8', border: '1px solid #8d6e63' }} onChange={handleImageChange} accept="image/*"/>
                    <TextField id="filled-basic" label="Name of you restaurant" variant="filled" color="warning" onChange={(e) => setName(e.target.value)}/>
                    <TextField id="filled-basic" label="Address" variant="filled" color="warning" onChange={(e) => setAddress(e.target.value)}/>
                    <TextField id="filled-basic" label="Site Web" variant="filled" color="warning" />
                    <TextField id="filled-basic" label="Email" variant="filled" color="warning" type="email" onChange={(e) => setEmail(e.target.value)}/>
                    <TextField id="filled-basic" label="Password" variant="filled" color="warning" type="password" onChange={(e) => setPassword(e.target.value)}/>
                  {/*<TextField id="filled-basic" label="Confirm your password" variant="filled" color="warning" type="password"// onChange={(e) => setConfirmPassword(e.target.value)}/>*/ }  
                    
                  </Box>
                  <Box sx={{ textAlign: "right" }} >
                    <Button id="close-button" onClick={handleClose} variant="outlined" sx={{
                      mt: "1vh",
                      mr: "1vw",
                      color: '#5d4037',
                      borderColor: '#5d4037',
                      '&:hover': {
                        borderColor: '#5d4037',
                        color: '#fff',
                        backgroundColor: '#4e342e',
                      },
                    }}>Close</Button>
                    <Button id="" onClick={handleSinup} variant="outlined" sx={{
                      mt: "1vh",
                      color: '#5d4037',
                      borderColor: '#5d4037',
                      '&:hover': {
                        borderColor: '#5d4037',
                        color: '#fff',
                        backgroundColor: '#4e342e',
                      },
                    }} >Sing up</Button>
                  </Box>
                </Box>
              </Modal>
  
              {/* /modal sing up */}
            </div>
          </Container>
        </Box>
        
      </div>
      <Alert1
        snackbarOpen={snackbarOpen1}
        setSnackbarOpen={setSnackbarOpen1}
        severity="error"
        message={localStorage.getItem("errorsingup")}
      />
        {/*<Alert1
        snackbarOpen={snackbarOpen11}
        setSnackbarOpen={setSnackbarOpen11}
        severity="error"
        message={"Please re-enter the same password in the field."}
                  />*/}
</>

  );
}

export default RegisterRestaurant;
