
import { Box, Stack, Typography } from '@mui/material';
import Rating from '@mui/material/Rating';
const IdRestaurant = () => {


  return (
    <div className="d-flex mt-2">
      <Box sx={{ borderRadius: '7px' }}>
        <Stack sx={{ margin: 2, gap: 2, marginTop: 2 }} direction={'row'}>
          <Box sx={{ display: "flex", marginLeft: "60px" }} flexDirection={"column"}>
            <img src="https://assets.architecturaldigest.in/photos/6385cf3311f0276636badfb6/16:9/w_2560%2Cc_limit/DSC_8367-Edit-W.png" width="800vw" />
            <Typography variant="h4"  sx={{ fontFamily: "Comic Sans MS" }}>Fastfoody</Typography>
            <Typography variant="body1"  sx={{ fontFamily: "Comic Sans MS", color: "#616161" }}>Site Web : www.Fastfoody.com</Typography>
            <Rating name="size-large" defaultValue={2.5} precision={0.5} readOnly  size="large" />
          </Box>
        </Stack>
      </Box>

    </div>
  );
}

export default IdRestaurant;
