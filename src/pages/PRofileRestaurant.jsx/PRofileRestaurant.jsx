import { Stack, Typography } from "@mui/material";
import Header from "../../compo/Header";
import About from "../../pages1/profile/About";
import IdRestaurant from "../../pages1/profile/idRestaurant";
import Menurestaurant from "../../pages1/profile/Menurestaurant/Menurestaurant";
import RowRadioButtonsGroup from "../../pages1/profile/Menurestaurant/RowRadioButtonsGroup";
import Phone from "../../pages1/profile/Phone";
import ProfileReservation from "./ProfileReservation";


const PRofileRestaurant = () => {
  return (
    <>

      <Stack sx={{ gap: 2 }} direction={'row'}>
        <div className="container" >
          <div className="row">
            <div className="col-md-8">
              <IdRestaurant />
            </div>
          </div>
        </div>


        <div className="col-md-4">

          <ProfileReservation />
        </div>

      </Stack>
      <div className="container" >
        <div className="col-8" >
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
            <Typography variant="h5" sx={{ fontFamily: "Comic Sans MS" }}> We're always here to help</Typography>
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

export default PRofileRestaurant;
