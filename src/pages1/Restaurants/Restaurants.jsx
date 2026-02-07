import { Box, Stack, Typography, useTheme } from "@mui/material";
import cardData from "./cardData";

import Cards1 from "./Cards1";





const Restaurants = ({link}) => {




  return (

    <Box sx={{ height: "520px" }}>
      <Stack sx={{ margin: 1, gap: 2, marginTop: 2 }} direction={'row'}>
        <Stack sx={{ margin: 2, ml: "-70px" }} direction={'column'}>

          <div className="carousel" style={{ marginTop: '-100px', marginLeft: "0px" }}>
            <Cards1 cardData={cardData} link={link} />
          </div>
        </Stack >
      </Stack>
    </Box>


  );
}

export default Restaurants;

