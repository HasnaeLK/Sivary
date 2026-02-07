import { Box, Divider, Stack, Typography, useTheme } from "@mui/material";
import StarsSharpIcon from '@mui/icons-material/StarsSharp';
import EventAvailableOutlinedIcon from '@mui/icons-material/EventAvailableOutlined';
import AutoGraphIcon from '@mui/icons-material/AutoGraph';
import LoyaltySharpIcon from '@mui/icons-material/LoyaltySharp';

const Oursite = () => {
  const theme = useTheme()
  return (
  
        <Box>
      <Typography variant="h5" sx={{ marginTop: "12px", fontFamily: "Comic Sans MS", fontWeight: "bold", color: theme.palette.info.main }}>How does it work ?</Typography>
      <div className='shadow rounded '>
      <Box sx={{ backgroundColor: '#e3f2fd', borderRadius: "8px", height: "17vh" }} >
        <Stack divider={<Divider orientation="vertical" flexItem />} sx={{ margin: 3, gap: 6}} direction={'row'} alignItems={"center"}>
          <Mybox icon={<StarsSharpIcon sx={{ color: '#3f51b5 '}} fontSize="large" />} title={"Best choise"} subTitle={"An unrivaled selection of restaurants for whatever you want"} />
          <Mybox icon={< AutoGraphIcon sx={{ color:  '#3f51b5 ' }} fontSize="large" />} title={"User reviews"} subTitle={"Decommendations and reviews from apowerful community"} />


          <Box sx={{ display: "flex", flexGrow: 1, alignItems: "center", gap: 1, py: 1 }}>
            <EventAvailableOutlinedIcon sx={{ color:  '#3f51b5 ' }} fontSize="large" />
            <Box>
              <Typography sx={{width:170, fontFamily: "Comic Sans MS", color: '#0d47a1' }} variant="body1">Easy reservation</Typography>
              <Typography
                sx={{ fontWeight: 300, color: theme.palette.text.secondary, }}
                variant="body1"
                marginTop={"10px"}>Instant,free,in Morroco !!!!!</Typography>
            </Box>

          </Box>

          <Mybox icon={<LoyaltySharpIcon sx={{ color:  '#3f51b5 '}} fontSize="large" />} title={"Exclusive benefits"} subTitle={"Offers for many restaurants and lots of other benefits with our loyalty program"} />

        </Stack>

      </Box>
      </div>
    </Box>
   
  );
}

export default Oursite;



const Mybox = ({ icon, title, subTitle }) => {
  const theme = useTheme();
  return (
    <Box sx={{ display: "flex", flexGrow: 1, alignItems: "center", gap: 1, py: 1 }}>
      {icon}
      <Box>
        <Typography sx={{ fontFamily: "Comic Sans MS", color: '#0d47a1' }} variant="body1">{title}</Typography>
        <Typography
          sx={{ fontWeight: 300, color: theme.palette.text.secondary, }}
          variant="body1"
          marginTop={"10px"}>{subTitle}</Typography>
      </Box>

    </Box>
  );
}