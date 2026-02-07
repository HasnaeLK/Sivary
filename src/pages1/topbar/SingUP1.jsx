import { Container, Typography } from '@mui/material';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Modal from '@mui/material/Modal';
import TextField from '@mui/material/TextField';
import axios from 'axios';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Alert1 from './alert';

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

const SingUp = ({ open1, setOpen1 }) => {
  //alert
  const [snackbarOpen1, setSnackbarOpen1] = useState(false);
  const showDangerSnackbar = () => {
    setSnackbarOpen1(true);
  };
  //alert
  const [snackbarOpen11, setSnackbarOpen11] = useState(false);
  const showSnackbarpassword = () => {
    setSnackbarOpen11(true);
  };

  //model
  const handleClose1 = (event) => {
    if (event.target.id === "close-button") {
      setOpen1(false);
    }
  };


  //api
  const navigate = useNavigate();

  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const baseUrl = "http://localhost:9091";

  const handleSinup = async ()=>{
    const params = {
      nom: nom,
      prenom: prenom,
      email: email,
      password: password
    }

    try {
      const response = await axios.post(`${baseUrl}/auth/SignUp`, params);
      console.log(response)
     /*if(password===confirmPassword){
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      navigate('/home');

     }else{
      showSnackbarpassword();
     }*/

      
      
    

    } catch (error) {
      console.log(error)
      /*localStorage.setItem("errorsingup", error.response.data.message)
      showDangerSnackbar();*/

    }
  };

  return (
    <>
      <Modal
        open={open1}
        onClose={handleClose1}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>

          <Container>
            <Typography variant="h4" sx={{ ml: "5vw", fontFamily: "Comic Sans MS", fontWeight: "bold", color: '#5d4037', mt: "15px" }}>Sing Up</Typography>
          </Container>


          <Box
            component="form"
            sx={{
              '& > :not(style)': { mt: 3, width: '100%' },
            }}
            noValidate
            autoComplete="off"
          >
            <TextField id="" label="First Name" variant="filled" color="warning" onChange={(e) => setPrenom(e.target.value)} />
            <TextField id="" label="Last Name" variant="filled" color="warning" onChange={(e) => setNom(e.target.value)} />
            <TextField id="" label="Email" variant="filled" color="warning" type="email" onChange={(e) => setEmail(e.target.value)} />
            <TextField id="" label="Password" variant="filled" color="warning" type="password" onChange={(e) => setPassword(e.target.value)} />
            <TextField id="" label="Confirm your password" variant="filled" color="warning" type="password" onChange={(e) => setConfirmPassword(e.target.value)}/>
          </Box>
          <Box sx={{ textAlign: "right" }} >
            <Button id="close-button" onClick={handleClose1} variant="outlined" sx={{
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
            <Button id="" onClick={handleSinup} variant="outlined" sx={{
              mt: "4vh",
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
      <Alert1
        snackbarOpen={snackbarOpen1}
        setSnackbarOpen={setSnackbarOpen1}
        severity="error"
        message={localStorage.getItem("error")}
      />
        <Alert1
        snackbarOpen={snackbarOpen11}
        setSnackbarOpen={setSnackbarOpen11}
        severity="error"
        message={"Please re-enter the same password in the field."}
      />
    </>
  );
}

export default SingUp;
