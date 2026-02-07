import { Typography, useTheme } from "@mui/material";


const Menu1 = ({name}) => {
  const theme =useTheme();
  return (
    <div>
      <Typography variant="h5" sx={{color: theme.palette.info.light ,fontWeightc:"bold",marginLeft:"110px"}} >{name}</Typography>
    </div>
  );
}

export default Menu1;
