import { styled, alpha } from '@mui/material/styles';
import InputBase from '@mui/material/InputBase';
import SearchIcon from '@mui/icons-material/Search';
import { Box, Container, Stack, Typography } from '@mui/material';
import { useTheme } from "@mui/material/styles";


const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  '&:hover': {
    backgroundColor: "#bdbdbd"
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
    // vertical padding + font size from searchIcon
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    width: '100%',
    [theme.breakpoints.up('md')]: {
      width: '20ch',
    },
  },
}));


const Content = () => {
  const theme = useTheme();

  return (
    <div className='shadow rounded'>
      <Box sx={{ backgroundColor: '#e3f2fd', borderRadius: '7px' }}>
        <Stack sx={{ margin: 2, gap: 2, marginTop: 2 }} direction={'row'}>
          <Box sx={{ marginTop: 3 }}>
            <img src="https://th.bing.com/th/id/R.0f1a4796830b163725b4fc3c5001ddd8?rik=cb9zfrCpaRVjYA&pid=ImgRaw&r=0" alt="Image" />
          </Box>

          <Box flexGrow={1} flexDirection={"column"}>
            <Container>
              <Typography variant="h3" sx={{ marginTop: "160px", fontFamily: "Comic Sans MS", fontWeight: "bold", color: '#3f51b5' }}>Find the restaurants in your city!</Typography>
            </Container>
            <Search sx={{ borderRadius: "22px", display: "flex", marginTop: "20px", height: "47px", backgroundColor: "#e0e0e0" }}>
              <SearchIconWrapper>
                <SearchIcon sx={{ color: '#3f51b5' }} />
              </SearchIconWrapper>
              <StyledInputBase
                placeholder="Location or Restaurant...."
                inputProps={{ 'aria-label': 'search' }}
                sx={{
                  width: '100%', // Utilisez 100% de la largeur disponible
                  [theme.breakpoints.up('md')]: {
                    width: 'auto', // Utilisez la largeur par défaut pour les écrans moyens et supérieurs
                  },
                }}
              />
            </Search>
          </Box>
        </Stack>
      </Box>
    </div>
  );
}

export default Content;