import Container from '@mui/material/Container'
import { Avatar, Box, InputBase, Stack, styled, Typography } from "@mui/material";
import SearchIcon from '@mui/icons-material/Search';
import { useTheme } from "@emotion/react";

const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: localStorage.getItem("currentMode") === "dark" ? '#616161' : '#e0e0e0',
  '&:hover': {
    backgroundColor: localStorage.getItem("currentMode") === "dark" ? '#757575' : '#bdbdbd',
  },
  marginLeft: 0,
  width: '100%',
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(1),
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
    // vertical padding + font size from searchIcon
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    width: '100%',
    [theme.breakpoints.up('sm')]: {
      width: '70ch',
      '&:focus': {
        width: '20ch',
      },
    },
  },
}));

             {/*<img src="https://www.pinterest.com/pin/848295279834098251/" alt="Image" 
            https://th.bing.com/th/id/R.0f1a4796830b163725b4fc3c5001ddd8?rik=cb9zfrCpaRVjYA&pid=ImgRaw&r=0/>
          https://pluspng.com/img-png/png-for-food-eating-well-is-always-in-season-950.png*/}
const Search1 = () => {
  const theme = useTheme();
  return (
    <Box sx={{ backgroundColor: localStorage.getItem("currentMode") === "dark" ? '#212121' : '#f5f5f5', borderRadius: "22px", height: "500px",alignItems:"center" }} >
      <Stack sx={{ margin: 2, gap: 2,marginTop:2 }} direction={'row'}>
      <Box sx={{ marginTop:3 }}>
        <img src="https://th.bing.com/th/id/R.0f1a4796830b163725b4fc3c5001ddd8?rik=cb9zfrCpaRVjYA&pid=ImgRaw&r=0" alt="Image" />
      </Box>
        
          <Box flexGrow={"22"} flexDirection={"column"}>
            <Container>
              <Typography variant="h3" sx={{ marginTop: "160px", fontFamily: "Comic Sans MS", fontWeight: "bold", color: theme.palette.info.main }}> Find your table for any occasion !</Typography>
            </Container>
            <Search sx={{ borderRadius: "22px", display: "flex ", marginTop: "20px", height: "47px", }}>
              <SearchIconWrapper >
                <SearchIcon sx={{ color: theme.palette.info.main }} />
              </SearchIconWrapper>
              <StyledInputBase
                placeholder="Location or Restaurant...."
                inputProps={{ 'aria-label': 'search' }}
              />
            </Search>
          </Box>
    </Stack >
    </Box >
  );
}

export default Search1;
