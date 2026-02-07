import IconWithCircle from './IconWithCircle';
import CloseFullscreenOutlinedIcon from '@mui/icons-material/CloseFullscreenOutlined';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import WhereToVoteOutlinedIcon from '@mui/icons-material/WhereToVoteOutlined';
import { Stack, Typography } from '@mui/material'
import LaunchOutlinedIcon from '@mui/icons-material/LaunchOutlined';

const About = () => {
  return (
    <>
      <Stack sx={{ margin: 1, gap: 1, marginTop: 0 }} direction={'column'}>

        <Stack sx={{ margin: 1, gap: 1, marginTop: 0 }} direction={'row'}>
          <IconWithCircle icon={<WhereToVoteOutlinedIcon />} />
          <Stack sx={{ margin: 1, marginTop: 0 }} direction={'column'}>
            <Typography variant="body1" sx={{ color: "#0288d1" }}>Location</Typography>
            <Typography variant="body2" sx={{ fontFamily: "Comic Sans MS", color: "#616161" }}>Hay salam , Tanger</Typography>
          </Stack>
        </Stack>

        <Stack sx={{ margin: 1, gap: 1, marginTop: 0 }} direction={'row'}>
          <IconWithCircle icon={<LaunchOutlinedIcon />} />
          <Stack sx={{ margin: 1, marginTop: 0 }} direction={'column'}>
            <Typography variant="body1" sx={{ color: "#0288d1" }}>Open at</Typography>
            <Typography variant="body2" sx={{ fontFamily: "Comic Sans MS", color: "#616161" }}>08:00 AM</Typography>
          </Stack>
        </Stack>

        <Stack sx={{ margin: 1, gap: 1, marginTop: 0 }} direction={'row'}>
          <IconWithCircle icon={<CloseFullscreenOutlinedIcon />} />
          <Stack sx={{ margin: 1, marginTop: 0 }} direction={'column'}>
            <Typography variant="body1" sx={{ color: "#0288d1" }}>Close at</Typography>
            <Typography variant="body2" sx={{ fontFamily: "Comic Sans MS", color: "#616161" }}>09:00 PM</Typography>
          </Stack>
        </Stack>

        <Stack sx={{ margin: 1, gap: 2, marginTop: 0 }} direction={'row'}>
          <IconWithCircle icon={<DescriptionOutlinedIcon />} />
          <Stack sx={{ margin: 1, marginTop: 0 }} direction={'column'}>
            <Typography variant="body1" sx={{ color: "#0288d1" }}>Learn more about us</Typography>
            <Typography variant="body2" sx={{ fontFamily: "Comic Sans MS", color: "#616161" }}>Le restaurant Fastfoody est un établissement de renom qui offre une expérience culinaire exceptionnelle. notre restaurant se distingue par son ambiance chaleureuse, son service impeccable et sa cuisine exquise</Typography>
          </Stack>
        </Stack>
  
      </Stack>

    </>
  );
}

export default About;
