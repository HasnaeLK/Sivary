import * as React from 'react';

import LocalCafeOutlinedIcon from '@mui/icons-material/LocalCafeOutlined';
import { alpha, Box, IconButton, InputBase, Stack, styled, Typography, useTheme } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import Login from './Login';
import SingUp from './SingUp';
import { useEffect, useState } from 'react';
import PermIdentityOutlinedIcon from '@mui/icons-material/PermIdentityOutlined';

import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  '&:hover': {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: '100%',
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(3),
    width: 'auto',
  },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    width: '100%',
    [theme.breakpoints.up('md')]: {
      width: '20ch',
    },
  },
}));



const TopBar = () => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const openMenu = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth <= 780);
  useEffect(() => {
    // Add a window resize event listener
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth <= 780); // Inverser la condition ici
    };

    window.addEventListener('resize', handleResize);

    // Remove the event listener when the component unmounts
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  const theme = useTheme();

  //modal login
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);

  // modal Sing up
  const [open1, setOpen1] = React.useState(false);
  const handleOpen1 = () => setOpen1(true);



  return (
    <>
      {/* nav */}
      <div className="container pt-2" id="totalecontent">
        <div className="d-flex justify-content-center">
          <div className="col-12">
            <nav className="navbar navbar-light shadow  rounded " style={{ backgroundColor: '#e3f2fd' }}>
              <div className="container-fluid">
                <Stack sx={{
                  gap: 1,
                  alignItems: "center",
                  justifyContent: "center",
                  height: "5vh",
                }} direction={"row"}>
                  <LocalCafeOutlinedIcon color="primary" />
                  <Typography variant="h6" sx={{ fontFamily: "Raleway", fontWeight: "bold" }} color="#2196f3"> Sivary</Typography>
                </Stack>
                {isSmallScreen ? (
                  <Box className="d-none d-lg-flex" flexGrow={1} flexDirection={"column"}>
                    <Search sx={{
                      borderRadius: 22, backgroundColor: "#e1f5fe",
                      border: '2px solid #01579b',
                      '&:hover': {
                        backgroundColor: "#e0e0e0",


                      }
                    }}>
                      <SearchIconWrapper>
                        <SearchIcon sx={{ color: '#3f51b5' }} />
                      </SearchIconWrapper>
                      <StyledInputBase
                        placeholder="Search…"
                        inputProps={{ 'aria-label': 'search' }}

                      />
                    </Search>
                  </Box>
                ) : (
                  <Box flexGrow={1} flexDirection={"column"}>
                    <Search sx={{
                      borderRadius: 22, backgroundColor: "#e1f5fe",
                      border: '2px solid #01579b',
                      '&:hover': {
                        backgroundColor: "#e0e0e0",
                      }
                    }}>
                      <SearchIconWrapper>
                        <SearchIcon sx={{ color: '#3f51b5' }} />
                      </SearchIconWrapper>
                      <StyledInputBase
                        placeholder="Search…"
                        inputProps={{ 'aria-label': 'search' }}
                      />
                    </Search>
                  </Box>
                )}
                <Box flexGrow={1} />
                {!isSmallScreen ? (
                  <form className="d-flex">
                    <button className="btn btn-outline-primary mx-2" type="button" onClick={handleOpen}>
                      Sing in
                    </button>

                    <Login open={open} setOpen={setOpen} />

                    <button className="btn btn-outline-primary" type="button" onClick={handleOpen1}>
                      Sing up
                    </button>

                    <SingUp open1={open1} setOpen1={setOpen1} />

                  </form>
                ) : (
                  <div>
                    <IconButton
                      color="inherit"
                      aria-label="more"
                      id="long-button"
                      aria-controls={open1 ? 'long-menu' : undefined}
                      aria-expanded={open1 ? 'true' : undefined}
                      aria-haspopup="true"
                      onClick={handleClick}
                    >
                      <PermIdentityOutlinedIcon color="primary" />
                    </IconButton>
                    <Menu
                      id="basic-menu"
                      anchorEl={anchorEl}
                      open={openMenu}
                      onClose={handleClose}
                      MenuListProps={{
                        'aria-labelledby': 'basic-button',
                      }}
                    >
                      <MenuItem onClick={handleClose}> 
                      <button className="btn btn-outline-primary" type="button" onClick={handleOpen}>
                      Sing  in
                    </button>
                    
                    </MenuItem>
                      <MenuItem onClick={handleClose}>   
                        <button className="btn btn-outline-primary" type="button" onClick={handleOpen1}>
                      Sing up
                    </button>

                    
                    </MenuItem>
                      
                    </Menu>
                    <Login open={open} setOpen={setOpen} />
                    <SingUp open1={open1} setOpen1={setOpen1} />
                  </div>

                )}
              </div>
            </nav>
          </div>
        </div>
      </div>
    </>
  );
}

export default TopBar;
