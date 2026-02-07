
import { Box, Stack, Typography } from "@mui/material";
import Header from "../../compo/Header";
import TopBar from "../topbar/topBar";
import About from "./About";
import CardReservation from "./CardReservation";
import IdRestaurant from "./idRestaurant";

import Menurestaurant from "./Menurestaurant/Menurestaurant";
import RowRadioButtonsGroup from "./Menurestaurant/RowRadioButtonsGroup";
import Phone from "./Phone";
import AutoGraphOutlinedIcon from '@mui/icons-material/AutoGraphOutlined';
const ProfileRestaurant = () => {
  return (
    <>
      <TopBar />
      <Stack sx={{ gap: 2}} direction={'row'}>
      <div className="container" >
        <div className="row">
          <div className="col-md-8">
            <IdRestaurant />
          </div>
        </div>
      </div>

     
          <div className="col-md-4">
            <CardReservation />
            <Box sx={{ display: "flex", flexGrow: 1, alignItems: "center", gap: 1, py: 1 }}>
            <AutoGraphOutlinedIcon sx={{color: '#1e88e5' }} fontSize="large"/>
            <Stack sx={{ gap: 2}} direction={'column'}>
            <Typography variant="body1" color= '#1e88e5' sx={{  mt:"9px" ,fontFamily: "Comic Sans MS" }}>  What are you waiting for? </Typography>
            <Typography variant="body1" color="initial" sx={{ mt:"-20px",fontFamily: "Comic Sans MS", color: "#616161" }}>  Join our family and make your life easier</Typography>
          
            </Stack>
          
            </Box>
          

            
          
          </div>
      
      </Stack>
      <div className="container" >
        <div className="col-12" >
          <hr />
        </div>
      </div>

      <div className="container">
        <div className="d-flex  mt-2">
          <div className="col-8 " >
            <Stack sx={{ margin: 1, gap: 1, marginTop: 0 }} direction={'row'}>
              <Header title={"About Us"} subtitle={"our Restaurant"} />
            </Stack>

            <Stack sx={{ margin: 1, gap: 1, marginTop: 0 }} direction={'row'}>
              <About />
            </Stack>

          </div>
        </div>
      </div>


      <div className="container" >
        <div className="col-12" >
          <hr />
        </div>
      </div>

      <div className="container">
        <div className="d-flex justify-content-center mt-2">
          <div className="col-12 " >
            <Stack sx={{ margin: 1, gap: 1, marginTop: 0 }} direction={'row'}>
              <Header title={"Menu"} subtitle={"our plates"} />
              <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}>
                <RowRadioButtonsGroup />
              </div>
            </Stack>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="d-flex justify-content-center">
          <div className="col-12">
            <Menurestaurant />
          </div>
        </div>
      </div>

      <div className="container " style={{ marginTop: "300px" }} >
        <div className="col-12" >
          <hr />
        </div>
      </div>

      <div className="container">
        <div className="d-flex justify-content-center">
          <div className="col-12">
            <Typography variant="h5" color="initial" sx={{ fontFamily: "Comic Sans MS" }}> We're always here to help</Typography>
          </div>
        </div>
      </div>

      <div className="container mt-3">
        <div className="d-flex justify-content-center">
          <div className="col-12">
            <Phone />
          </div>
        </div>
      </div>






    </>
  );
}

export default ProfileRestaurant;

