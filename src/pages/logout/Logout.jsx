
import { Box, Button,  Stack, Typography, useTheme } from "@mui/material";


const Logout = () => {
  const theme = useTheme();

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "80vh" }}>
      <Box sx={{ ml: 0, backgroundColor: localStorage.getItem("currentMode") === "dark" ? theme.palette.background.default : '#f5f5f5', borderRadius: "22px", height: "300px", width: "450px",border: "0.5px solid #ccc" }}>
        <Stack sx={{ gap: 3 }} direction="column">
          <Typography variant="h4" sx={{ marginTop: 10, fontFamily: "Comic Sans MS", fontWeight: "bold", color: theme.palette.info.main, ml: 1 }}> Are you sure you want to </Typography>
          <Typography variant="h4" sx={{ fontFamily: "Comic Sans MS", fontWeight: "bold", color: theme.palette.info.main, ml: 20 ,mt:-4}}>  sign out?</Typography>

      
          
              <Button sx={{ width: '250px', margin: "auto" ,mt:4}} variant="outlined">
                Sign out
              </Button>
        
          
        </Stack>
      </Box>
    </div>
  );
}

export default Logout;
