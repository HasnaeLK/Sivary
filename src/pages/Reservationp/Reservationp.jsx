
import { DataGrid } from '@mui/x-data-grid';
import { useState } from 'react';
import { rowsData } from './data';
import Header from '../../compo/Header';
import { useTheme } from '@emotion/react';
import { Box, Typography } from '@mui/material';
import { AdminPanelSettingsOutlined, LockOpenOutlined, SecurityOutlined } from '@mui/icons-material';
import HourglassTopTwoToneIcon from '@mui/icons-material/HourglassTopTwoTone';
import DoDisturbOnOutlinedIcon from '@mui/icons-material/DoDisturbOnOutlined';
import CheckOutlinedIcon from '@mui/icons-material/CheckOutlined';
  const Reservationp = () => {
    const [rows, setRows] = useState(rowsData); // Assurez-vous que vous avez "rowsData" contenant vos données initiales
    const theme = useTheme();
  const columns = [
    {
      field: "col1",
      headerName: "Name of restaurant",
      flex: 1,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "col2",
      headerName: "Email",
      width: 250,
      align: "center",
      headerAlign: "center",
    },
   
    {
      field: "col3",
      headerName: "Reservation_date_time",
      flex: 1,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "col5",
      headerName: "Nbr_table",
      flex: 1,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "col6",
      headerName: "Nbr_people",
      flex: 1,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "Status",
      headerName: "Status",
      flex: 1,
      align: "center",
      headerAlign: "center",
      renderCell: ({ row }) => { // Utiliser "row" au lieu de "rows: { Status }"
        const { Status } = row; // Accéder à la propriété "Status" de "row"
        return (
          <Box
            sx={{
              p: "5px",
              width: "99px",
              borderRadius: "3px",
              textAlign: "center",
              display: "flex",
              justifyContent: "space-evenly",

              backgroundColor:
              Status === "en attente"
                  ? theme.palette.primary.dark
                  :   Status === "annulée"
                  ? theme.palette.error.dark
                  : "#3da58a",
            }}
          >
            {Status === "confirmée" && (
              <CheckOutlinedIcon
                sx={{ color: "#fff" }}
                fontSize="small"
              />
            )}

            {Status === "annulée"&& (
              <DoDisturbOnOutlinedIcon sx={{ color: "#fff" }} fontSize="small" />
            )}

            {Status === "en attente" && (
              <HourglassTopTwoToneIcon sx={{ color: "#fff" }} fontSize="small" />
            )}

            <Typography sx={{ fontSize: "13px", color: "#fff" }}>
              {Status}
            </Typography>
          </Box>
        );
      },
    },
  ];
  return (
    <div >
      <Header title={"RESERVATION"} subtitle={"reservation"}/>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
        <div style={{ width: "80vw" }}>
          <DataGrid rows={rows} columns={columns} />
        </div>
      </div>

    </div>
  );
}

export default Reservationp;
