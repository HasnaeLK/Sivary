import dayjs from 'dayjs';

import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { renderTimeViewClock } from '@mui/x-date-pickers/timeViewRenderers';
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import GroupOutlinedIcon from '@mui/icons-material/GroupOutlined';
import { IconButton } from '@mui/material';
import MoreOutlinedIcon from '@mui/icons-material/MoreOutlined';

const ProfileReservation = () => {


  return (
    <div style={{ position: 'relative', border: '2px solid #000', height: '370px', width: '80%', marginTop: '60px', borderColor: "#1976d2" }}>
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '70px', border: '1px solid #000', backgroundColor: localStorage.getItem("currentMode") === "dark" ? '#0d47a1' : '#1e88e5', borderColor: "#1976d2" }}>
        <div style={{ padding: '20px' }}>
          <Typography variant="h6" sx={{ fontFamily: "Comic Sans MS", textAlign: "center", color: "#e0f7fa" }}>Reserve now</Typography>
        </div>
      </div>
      <div style={{ position: 'absolute', top: '70px', left: 0, width: '100%', height: '300px', border: '1px solid #000', borderColor: "#1976d2" }}>
        <div style={{ padding: '20px' }}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DemoContainer components={['DateTimePicker', 'DateTimePicker']}>
              <DateTimePicker
                label="Select Date and Time"
                minDateTime={dayjs()}
                viewRenderers={{
                  hours: renderTimeViewClock,
                  minutes: renderTimeViewClock,
                  seconds: renderTimeViewClock,
                }}
              
                
              />

            </DemoContainer>
          </LocalizationProvider>
          <Box
            component="form"
            sx={{
              '& > :not(style)': { m: 1, width: '25ch' },
            }}
            noValidate
            autoComplete="off"
          >
            <TextField id="outlined-basic" label="Number of people" variant="outlined" type="number" style={{ width: '100%', marginLeft: "-1px", marginTop: "17px" }} InputProps={{
              endAdornment: (
                <IconButton>
                  <GroupOutlinedIcon />
                </IconButton>
              ),
            }} />
            <TextField id="outlined-basic" label="Number of table" variant="outlined" type="number" style={{ width: '100%', marginLeft: "-1px" }}  InputProps={{
              endAdornment: (
                <IconButton>
                  <MoreOutlinedIcon />
                </IconButton>),
            }}/>
            <button className="btn btn-outline-primary" type="button" style={{ width: "80px", marginRight: "auto", marginLeft: "16vw" }} >
              Reserve
            </button>

          </Box>
        </div>
      </div>
    </div>
  );
}

export default ProfileReservation;
