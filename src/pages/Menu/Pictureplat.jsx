import { PhotoCamera } from '@mui/icons-material';
import { Avatar, IconButton, Typography } from '@mui/material';
import { useState } from 'react';

const Pictureplat = () => {
  const [open, setOpen] = useState(false);
  const [imageSrc, setImageSrc] = useState('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM5f91hf_edkVTBebwtEEkMOEPY8V4rI1eFQ&usqp=CAU');

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImageSrc(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };
  return (
    <div>
    <Avatar
      sx={{
        width: "12vw",
         height: "24vh"
      }}
      alt="Avatar"
      src={imageSrc}

    />
    <input
      type="file"
      accept="image/*"
      onChange={handleImageChange}
      style={{ display: 'none' }}
      id="image-input"
    />
    <label htmlFor="image-input"
     style={{
      position: 'absolute',
        }}>
      <IconButton
        color="primary"
        component="span"
        sx={{marginLeft:"-20px"}}
      >
        <PhotoCamera />
        <Typography sx={{fontFamily: "Comic Sans MS", color: "#757575",mx:1}} variant="body1">Give your dish a picture</Typography>
      </IconButton>
      
    </label>
  </div>
  );
}

export default Pictureplat;
