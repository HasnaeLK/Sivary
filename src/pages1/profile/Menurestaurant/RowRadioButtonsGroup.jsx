import { useState, useEffect } from 'react';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import React from 'react';

export default function ResponsiveComponent() {
  const [selectedValue, setSelectedValue] = useState('Breakfast');
  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth <= 365); // Inverser la condition ici
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);

  useEffect(() => {
  
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth <= 803); 
    };

    window.addEventListener('resize', handleResize);

    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleChange = (event) => {
    setSelectedValue(event.target.value);
  };

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      {isSmallScreen ? (
        <div>
          <Button
            id="basic-button"
            aria-controls={open ? 'basic-menu' : undefined}
            aria-haspopup="true"
            aria-expanded={open ? 'true' : undefined}
            onClick={handleClick}
          >
            Category
          </Button>
          <Menu
            id="basic-menu"
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            MenuListProps={{
              'aria-labelledby': 'basic-button',
            }}
          >
            
            <MenuItem onClick={handleClose}>Breakfast</MenuItem>
            <MenuItem onClick={handleClose}>Lunch</MenuItem>
            <MenuItem onClick={handleClose}>Dinner</MenuItem>
            <MenuItem onClick={handleClose}>Fastfood</MenuItem>
          </Menu>
        </div>
      ) : (
        <FormControl>
          <FormLabel id="demo-row-radio-buttons-group-label">Category</FormLabel>
          <RadioGroup
            row
            aria-labelledby="demo-row-radio-buttons-group-label"
            name="row-radio-buttons-group"
            value={selectedValue}
            onChange={handleChange}
          >
            <FormControlLabel value="Breakfast" control={<Radio />} label="Breakfast" />
            <FormControlLabel value="Lunch" control={<Radio />} label="Lunch" />
            <FormControlLabel value="Dinner" control={<Radio />} label="Dinner" />
            <FormControlLabel value="Fastfood" control={<Radio />} label="Fastfood" />
          </RadioGroup>
        </FormControl>
      )}
    </>
  );
}
