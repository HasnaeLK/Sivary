import { Stack, Typography } from "@mui/material";
import IconWithCircle from "./IconWithCircle";
import LocalPhoneOutlinedIcon from '@mui/icons-material/LocalPhoneOutlined';


const Phone = () => {
  return (
    <Stack sx={{ margin: 1, gap: 1, marginTop: 0 }} direction={'row'}>
    <IconWithCircle icon={<LocalPhoneOutlinedIcon />} />
    <Stack sx={{ margin: 1, marginTop: 0 }} direction={'column'}>
      <Typography variant="body1" sx={{ color: "#0288d1" }}>Call the restaurant</Typography>
      <Typography variant="body2" sx={{ fontFamily: "Comic Sans MS", color: "#616161" }}>0706257832</Typography>
    </Stack>
  </Stack>
  );
}

export default Phone;
