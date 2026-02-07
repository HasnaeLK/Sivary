import * as React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import { Button, Stack, Typography, useTheme } from '@mui/material';

const Changepassword = () => {
  const theme = useTheme();
  return (
    <Box
    component="form"
    sx={{
      '& > :not(style)': { m: 15,ml:60 , width: '40ch' },
    }}
    noValidate
    autoComplete="off"
  >
    
    <Stack sx={{ gap: 4 }} direction={"column"}>
    <Typography variant="h5" sx={{  fontFamily: "Comic Sans MS", fontWeight: "bold", color: theme.palette.info.main ,ml:"35px"}}> Reset Account Password</Typography>
    <TextField id="outlined-basic" label="New Password" variant="outlined" />
    <TextField id="outlined-basic" label="Confirm Password" variant="outlined" />
    <Button variant="outlined">Save Changes</Button>
    </Stack>
    
  </Box>
  );
}

export default Changepassword;
