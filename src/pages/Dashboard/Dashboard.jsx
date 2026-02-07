
import { Typography, useTheme } from "@mui/material";
import Restaurants from "../../pages1/Restaurants/Restaurants";
import Element from "./element."
import Search1 from "./Search1";


const Dashboard = () => {
  const theme = useTheme()
  return (


    <div>


      <Search1 />
      <div className="container">
        <div className="d-flex justify-content-center mt-4">
          <div className="col-12 " >
            <Typography variant="h5" sx={{ marginTop: "12px", fontFamily: "Comic Sans MS", fontWeight: "bold", color: theme.palette.info.main }}>How does it work ?</Typography>
          </div>
        </div>
      </div>


      <Element />

      <div className="container">
        <div className="d-flex justify-content-center mt-4">
          <div className="col-12 " >
            <Typography variant="h5" sx={{ marginTop: "12px", fontFamily: "Comic Sans MS", fontWeight: "bold", color: theme.palette.info.main }}>Restaurants chosen for you !!</Typography>
          </div>
        </div>
      </div>


      <div className="container">
        <div className="d-flex justify-content-center mt-4">
          <div className="col-12 " >
            <Restaurants link={"PRofileRestaurant"} />
          </div>
        </div>
      </div>

      <div className="container">
        <div className="d-flex justify-content-center mt-4">
          <div className="col-12 " >
            <Typography variant="h5" sx={{ marginTop: "12px", fontFamily: "Comic Sans MS", fontWeight: "bold", color: theme.palette.info.main }}>Restaurants in your location !!</Typography>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="d-flex justify-content-center mt-4">
          <div className="col-12 " >
            <Restaurants link={"PRofileRestaurant"} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
