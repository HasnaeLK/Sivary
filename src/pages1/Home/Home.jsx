import Oursite from "../Oursite/Oursite";
import Content from "../Content/Content";
import Restaurants from "../Restaurants/Restaurants";
import TopBar from "../topbar/topBar";
import RegisterRestaurant from "../RegisterRestaurant/RegisterRestaurant";
import { Typography, useTheme } from "@mui/material";

localStorage.setItem("utilisateur", "client")
const Home = () => {
  const theme = useTheme()
  return (
    <div>

      <TopBar />

      <div className="container">
        <div className="d-flex justify-content-center mt-4">
          <div className="col-12 " >
            <Content />
          </div>
        </div>
      </div>

      <div className="container">
        <div className="d-flex justify-content-center mt-0">
          <div className="col-12 " >
            <Oursite />
          </div>
        </div>
      </div>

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
            <Restaurants link={"/profile"} />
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
            <Restaurants />
          </div>
        </div>
      </div>


      <div className="container">
        <div className="d-flex justify-content-center mt-5">
          <div className="col-12 " >
            <RegisterRestaurant />
          </div>
        </div>
      </div>







    </div>
  );
}

export default Home;
