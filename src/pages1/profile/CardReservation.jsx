import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import { CardActionArea} from '@mui/material';

export default function CardReservation() {
  return (
    <div className="d-flex mt-4">
      <Card sx={{ maxWidth: 345, boxShadow: "0px 0px 11px rgba(0, 0, 0, 0.2)", borderRadius: "10px" }}>
        <CardActionArea>
          <div style={{ position: "relative" }}>
            <CardMedia
              component="img"
              height="450" 
              image="https://media.istockphoto.com/id/1217766684/photo/blue-fabric-on-podium-shelf-or-empty-studio-display-on-light-blue-gradient-background-with.webp?b=1&s=170667a&w=0&k=20&c=4ARV7LPnWyMtsAVDtP78LUCvzLXRrekEsiKr3sALa1I="
              alt="green iguana"
            />
            
            <div style={{
              position: "absolute",
              bottom: "0",
              left: "0",
              right: "0",
              top: "0",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              background: "rgba(0, 0, 0, 0.001)",
              color: "white",
              padding: "16px",
              textAlign: "center"
            }}>
              <Typography variant="h5" sx={{ fontFamily: "Comic Sans MS" }}>
                To Reserve Your Table, Join Our Sivary Family !!
              </Typography>
            </div>
          </div>
        </CardActionArea>
      </Card>
    </div>
  );
}
