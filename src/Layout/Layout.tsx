import React from 'react'
import img1 from '../image/Group 1116606595 (2).png'
import useDarkMode from '../page/useDarkMode';
import { Link, Outlet } from 'react-router-dom';
import { SearchOutlined } from '@mui/icons-material';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import IconButton from "@mui/material/IconButton";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import Avatar from '@mui/material/Avatar';
import HomeIcon from '@mui/icons-material/Home';
import TocIcon from '@mui/icons-material/Toc';
import SellOutlinedIcon from '@mui/icons-material/SellOutlined';
import FolderCopyOutlinedIcon from '@mui/icons-material/FolderCopyOutlined';


const Layout = () => {
 const [theme, toggleTheme] = useDarkMode();


    
  return (
    <div className='dark:bg-gray-800'>

  <div className="w-full bg-gray-900 h-[80px] flex items-center space-x-6 px-6">
  <img className="w-[180px] h-[60px] ml-[20px]" src={img1} alt="" />

  <div className="relative w-[300px]">
    <input
      type="text"
      placeholder="Search..."
      className="w-full h-[40px] pl-11 ml-[100px] pr-4 rounded-md bg-[#1C2536] text-white placeholder-white shadow-md border border-gray-700 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-colors duration-200"
    />
    <SearchOutlined className="absolute left-3 top-1/2 transform ml-[100px] -translate-y-1/2 text-white text-lg" />
  </div>
 <Avatar sx={{ bgcolor: 'gray', marginLeft:'440px'}}>S</Avatar>

  <select className="w-[300px] h-[40px] bg-[#1C2536] text-white rounded-md px-4 shadow-md border border-gray-700 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition duration-200">
    <option value="">Sabrina Yuldosheva</option>
    <option value="">Nozina Bozorova</option>
  </select>

  <NotificationsNoneIcon className="text-white text-[28px]" />

  <IconButton
    onClick={toggleTheme}
    sx={{
      width: "15px",
      height: "45px",
      bgcolor: "transparent",
      color: "white",
      "&:hover": { bgcolor: "rgba(255, 255, 255, 0.1)" },
    }}
  >
    {theme === "dark" ? (
      <LightModeIcon sx={{ fontSize: 24, color: "white" }} />
    ) : (
      <DarkModeIcon sx={{ fontSize: 24, color: "white" }} />
    )}
  </IconButton>

  
</div>

    


    
 












   <div className='flex'>

    <div className='w-[21%]  h-[1300px]  bg-gray-900 '>
      
     <div className="flex flex-col gap-6 pl-[25px] pt-[50px]">

      <Link to={'/dashboard'}>
  <div className="flex items-center gap-2 hover:bg-[#ffffff67] h-[50px]  w-[270px] pl-[15px] rounded ">
    <HomeIcon style={{ color: "white", fontSize: '30px' }} />
    <span className="text-white text-lg font-medium">Dashboard</span>
  </div>
     </Link>

     <Link to={'/orders'}>
  <div className="flex items-center gap-2 hover:bg-[#ffffff67] h-[50px]  w-[270px] pl-[15px] rounded ">
    <TocIcon style={{ color: "white", fontSize: '30px' }} />
    <span className="text-white text-lg font-medium">Orders</span>
  </div>
     </Link>

     <Link to={'./products'}>
  <div className="flex items-center gap-2 hover:bg-[#ffffff67] h-[50px]  w-[270px] pl-[15px] rounded ">
    <SellOutlinedIcon style={{ color: "white", fontSize: '30px' }} />
    <span className="text-white text-lg font-medium">Products</span>
  </div>
     </Link>


  <Link to={'./categories'}>
  <div className="flex items-center gap-2 hover:bg-[#ffffff67] h-[50px] w-[270px] pl-[15px] rounded ">
    <FolderCopyOutlinedIcon style={{ color: "white", fontSize: '30px' }} />
    <span className="text-white text-lg font-medium">Categories</span>
  </div>
  </Link>


</div>


    </div>






     <div className='w-[79%]'>
      <Outlet/>
    </div>



   </div>














    </div>
  )
}

export default Layout