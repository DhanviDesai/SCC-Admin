import React, { useState } from 'react';
import {
  AppBar,
  Box,
  CssBaseline,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  useTheme,
  Avatar,
  Menu,
  MenuItem,
} from '@mui/material';
import {
  Menu as MenuIcon,
  LayoutDashboard,
  Trophy,
  Swords,
  Building,
  BarChart2,
  ChevronLeft,
  Calendar,
  Settings as SettingsIcon,
  LogOut,
  Home,
} from 'lucide-react';
import myLogo from '../../logo_dt_1.png';
import { signOut } from 'firebase/auth';
import { auth } from '../../firebase';

const drawerWidth = 240;

const Layout = ({ children, activeTab, setActiveTab }) => {
  const [mobileOpen, setMobileOpen] = useState(true);
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const theme = useTheme();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = async () => {
    await signOut(auth);
    handleClose();
  };
  
  const menuItems = [
    // { text: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { text: 'Home', icon: <Home size={20} /> },
    { text: 'Sports', icon: <Trophy size={20} /> },
    { text: 'Tournaments', icon: <Swords size={20} /> },
    { text: 'Companies', icon: <Building size={20} /> },
    // { text: 'Results', icon: <BarChart2 size={20} /> },
    // { text: 'Settings', icon: <SettingsIcon size={20} /> },
  ];

  const drawerContent = (
    <Box content="div" sx={{marginTop: 8}}>
      <List>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton
              selected={activeTab === item.text}
              onClick={() => { setActiveTab(item.text); if(mobileOpen) handleDrawerToggle(); }}
              sx={{ margin: '4px 8px', borderRadius: '8px', '&.Mui-selected': { backgroundColor: theme.palette.primary.main + '20', color: theme.palette.primary.main, '& .MuiListItemIcon-root': { color: theme.palette.primary.main } } }}
            >
              <ListItemIcon sx={{ minWidth: '40px' }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar position='fixed' 
        sx={{
            backgroundColor: theme.palette.background.paper,
            color: theme.palette.text.primary,
            zIndex: (theme) => theme.zIndex.drawer + 1,
            borderRadius: 0
        }}
      >
        <Toolbar sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: [1] }}>
            <Box component="div" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <IconButton
                color="inherit"
                aria-label="open drawer"
                edge="start"
                onClick={handleDrawerToggle}
                sx={{ mr: 2, display: { sm: 'block', md: 'none', lg: 'none' }, color: theme.palette.text.primary }}
            >
                <MenuIcon />
            </IconButton>
            <Avatar src={myLogo} sx={{ marginLeft: 2, width: 56, height: 56 }} />
            <Typography variant="h6" noWrap component="div" color={theme.palette.text.primary}>
                
            </Typography>
            </Box>
            <Box component="div">
                <Avatar sx={{ marginRight: 2, bgColor: theme.palette.primary}} onClick={(event) => setAnchorEl(event.currentTarget)}>A</Avatar>
            </Box>
            <Menu
                anchorEl={anchorEl}
                id="account-menu"
                open={open}
                onClose={handleClose}
                onClick={handleClose}
                slotProps={{
                paper: {
                    elevation: 0,
                    sx: {
                    overflow: 'visible',
                    filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
                    padding: 1,
                    '& .MuiAvatar-root': {
                        width: 32,
                        height: 32,
                        ml: -0.5,
                        mr: 1,
                    },
                    '&::before': {
                        content: '""',
                        display: 'block',
                        position: 'absolute',
                        top: 0,
                        right: 14,
                        width: 10,
                        height: 10,
                        bgcolor: 'background.paper',
                        transform: 'translateY(-50%) rotate(45deg)',
                        zIndex: 0,
                    },
                    },
                },
                }}
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                >
                <MenuItem onClick={handleLogout}>
                <ListItemIcon>
                    <LogOut fontSize="small" />
                </ListItemIcon>
                Logout
                </MenuItem>
            </Menu>
        </Toolbar>
      </AppBar>
      <Drawer variant="permanent" sx={{ display: { xs: 'none', sm: 'none', md: 'block', lg: 'block'}, width: drawerWidth, flexShrink: 0, ['& .MuiDrawer-paper']: { display: { xs: 'none', sm: 'none', md: 'block', lg: 'block'}, width: drawerWidth, boxSizing: 'border-box'}}}>
        {drawerContent}
      </Drawer>
      <Drawer variant="temporary" open={mobileOpen} onClose={handleDrawerToggle} ModalProps={{ keepMounted: true }} sx={{ display: { xs: 'block', sm: 'block', md: 'none', lg: 'none' }, '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth } }}>
          {drawerContent}
      </Drawer>
      <Box component="main" sx={{ flexGrow: 1, p: 3, width: { xs: '100%', sm: '100%', md: `calc(100% - ${drawerWidth}px)`, lg: `calc(100% - ${drawerWidth}px)` } }}>
        <Toolbar />
        {children}
      </Box>
    </Box>
  );
}

export default Layout;
