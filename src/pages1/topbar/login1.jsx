import { Box, Button, Container, Modal, TextField, Typography } from '@mui/material';
import axios from 'axios';
import { useState } from 'react';
import Alert1 from './alert';
import { useNavigate } from 'react-router-dom';



const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: '#d7ccc8',
  border: '1px solid #8d6e63',
  boxShadow: '0px 0px 10px #8d6e63',
  p: 4,

};

const Login = ({ open, setOpen }) => {
  //alert success
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const showSuccessSnackbar = () => {
    setSnackbarOpen(true);
  };
  //alert danger
  const [snackbarOpen1, setSnackbarOpen1] = useState(false);
  /*const showDangerSnackbar = () => {
    setSnackbarOpen1(true);
  };*/
  //model
  const handleClose = (event) => {
    if (event.target.id === "close-button") {
      setOpen(false);
    }
  };

  //Api
  //const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');


  const handleLogin = async () => {
    const params = {
      email: email,
      password: password
    };

    try {
      const response = await axios.post("http://localhost:9091/auth/SignIn", params);
      console.log(response)

      //  localStorage.setItem('token', response.data.token);
      // localStorage.setItem('user', JSON.stringify(response.data.user));
      // showSuccessSnackbar();
      // Utilisez le navigateur pour rediriger vers la page "/test"
      //  navigate('/home');

    } catch (error) {
      console.log("hhhhh")
      // console.error( error.response.data.message  );
      //localStorage.setItem("error",error.response.data.message)
      // showDangerSnackbar();
    }
  };
  return (
    <>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>

          <Container>
            <Typography variant="h4" sx={{ ml: "5vw", fontFamily: "Comic Sans MS", fontWeight: "bold", color: '#5d4037', mt: "15px" }} >Sing In</Typography>
          </Container>


          <Box
            component="form"
            sx={{
              '& > :not(style)': { mt: 3, width: '100%' },
            }}
            noValidate
            autoComplete="off"
          >
            <TextField label="Email" variant="filled" color="warning" type="email" onChange={(e) => setEmail(e.target.value)} />
            <TextField label="Password" variant="filled" color="warning" type="password" onChange={(e) => setPassword(e.target.value)} />

          </Box>
          <Box sx={{ textAlign: "right" }} >
            <Button id="close-button" onClick={handleClose} variant="outlined" sx={{
              mt: "4vh",
              mr: "1vw",
              color: '#5d4037',
              borderColor: '#5d4037',
              '&:hover': {
                borderColor: '#5d4037',
                color: '#fff',
                backgroundColor: '#4e342e',
              },
            }}>Close</Button>
            <Button id="" onClick={handleLogin} variant="outlined" sx={{
              mt: "4vh",
              color: '#5d4037',
              borderColor: '#5d4037',
              '&:hover': {
                borderColor: '#5d4037',
                color: '#fff',
                backgroundColor: '#4e342e',
              },
            }} >Sing in</Button>
          </Box>
        </Box>
      </Modal>
      <Alert1 snackbarOpen={snackbarOpen} setSnackbarOpen={setSnackbarOpen} severity={"success"} message={"Sign in successful!"} />
      <Alert1
        snackbarOpen={snackbarOpen1}
        setSnackbarOpen={setSnackbarOpen1}
        severity="error"
        message={localStorage.getItem("error")}
      />
    </>
  );
}

export default Login;
