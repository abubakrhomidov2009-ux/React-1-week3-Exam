import * as React from 'react';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { NavLink } from 'react-router';

export default function Drawer() {
    const id = React.useId();
    const buttonId = `${id}-button`;
    const menuId = `${id}-menu`;
    const [anchorEl, setAnchorEl] = React.useState(null);
    const open = Boolean(anchorEl);
    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };

    return (
        <div>
            <Button
                id={buttonId}
                aria-controls={open ? menuId : undefined}
                aria-haspopup="true"
                aria-expanded={open}
                onClick={handleClick}
                sx={{
                    color: "white",
                    padding: 0,
                    minWidth: "auto",
                    textTransform: "uppercase",
                    fontSize: "16px",
                    borderRadius: 0,
                    "& .MuiButton-endIcon": {
                        marginLeft: "4px",
                        color: "#fff",
                    },
                    "&:hover": {
                        color: "#e6c54a",
                        backgroundColor: "transparent",
                        borderBottom: "3px solid #e6c54a",
                    },
                }}
            >
                <div className='text-3xl lg:text-[17px] '>
                    BUY
                </div>
            </Button>
            <Menu
                id={menuId}
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                PaperProps={{
                    sx: {
                        bgcolor: "#222",
                        color: "#fff",
                        border: "1px solid #555",
                        borderRadius: 0,
                        minWidth: 300,
                        mt: 1,
                        "& .MuiMenuItem-root": {
                            py: 1.5,
                            fontSize: "16px",
                        },
                        "& .MuiMenuItem-root:hover": {
                            bgcolor: "#e6c54a",
                            color: "#000",
                        },
                    },
                }}
            >
                <MenuItem
                    onClick={handleClose}
                    sx={{
                        color: "#fff",
                        bgcolor: "#272727",
                        py: 1.5,
                        px: 3,
                        "&:hover": {
                            bgcolor: "#e4c347",
                            color: "#000",
                        },
                    }}>
                    Category number one</MenuItem>
                <MenuItem
                    onClick={handleClose}
                    sx={{
                        bgcolor: "#272727",
                        color: "white",
                        py: 1.5,
                        px: 3,
                        "&:hover": {
                            bgcolor: "#e4c347",
                        },
                    }}
                >
                    <NavLink to={"/Apartments"}>
                        Apartments in Dubai
                    </NavLink>

                </MenuItem>
                <MenuItem
                    onClick={handleClose}
                    sx={{
                        bgcolor: "#272727",
                        color: "#fff",
                        py: 1.5,
                        px: 3,
                        "&:hover": {
                            bgcolor: "#e4c347",
                            color: "#000",
                        },
                    }}
                >Category number twenty five</MenuItem>
            </Menu>
        </div>
    );
}
