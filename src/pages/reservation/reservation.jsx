

import { IconButton } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import DeleteIcon from '@mui/icons-material/Delete';
import { useState } from 'react';
import { rowsData } from './data';
import DoneOutlineIcon from '@mui/icons-material/DoneOutline';
import Header from '../../compo/Header';
import { pink } from '@mui/material/colors';




const Reservation = () => {
  const [rows, setRows] = useState(rowsData); // Assurez-vous que vous avez "rowsData" contenant vos données initiales

  const handleDelete = (id) => {
    const updatedRows = rows.filter(row => row.id !== id);
    setRows(updatedRows);
  };
  const columns = [
    {

      
      field: "col1",
      headerName: "Name",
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
      field: "col4",
      headerName: "Phone Number",
      flex: 1,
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
      field: "col7",
      headerName: "Status",
      flex: 1,
      align: "center",
      headerAlign: "center",
      renderCell: (params) => {

        return (
          <div>
            <IconButton
              aria-label="delete"
              size="large"
              onClick={() => {
                handleDelete(params.row.id);
                //appelle d'autre fonction nom();
              }}
              color="success"

            >
                <DoneOutlineIcon />
            </IconButton>




            <IconButton
              aria-label="delete"
              size="large"
              onClick={() => handleDelete(params.row.id)}
              sx={{ color: pink[500] }}

            >
              <DeleteIcon />
            </IconButton>

          </div>
        );
      },
    },
  ];
  return (

    <div>
      <Header title={"RESERVATION"} subtitle={"reservation"} />

      <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
        <div style={{ width: "80vw" }}>
          <DataGrid rows={rows} columns={columns} />
        </div>
      </div>
    </div>


  );
}

export default Reservation;
