import React from 'react';
import { Box, IconButton } from '@mui/material';
import { Circle } from '@mui/icons-material';

const IconWithCircle = ({ icon }) => {
  return (
    <Box
      display="flex"
      alignItems="center"
      justifyContent="center"
      position="relative"
      width="60px"
      height="50px"
    >
      <IconButton
        style={{
          backgroundColor: 'transparent',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {icon}
      </IconButton>
      <Circle
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          zIndex: 0,
          color: '#0288d1', // Couleur du cercle
          width: '100%',
          height: '100%',
        }}
      />
    </Box>
  );
};

export default IconWithCircle;
