import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { useDispatch, useSelector } from 'react-redux';
import { deleteSubCategory, fetchSubCategories } from '../api/GetApi';
import img1 from '../image/hero_endframe__cvklg0xk3w6e_large 2.png'
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import { TextField, Button, MenuItem, Select, InputLabel, FormControl } from "@mui/material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";


const Banners = () => {

    const [category, setCategory] = useState("");
  const [title, setTitle] = useState("");

  const handleSave = () => {
    console.log({
      category,
      time: "05d/23h/59m/35s", 
      title
    });
  };

  const dispatch = useDispatch()
  const { subCategories = [] } = useSelector((state) => state.category);

  const handleDelete = (id) => {
  dispatch(deleteSubCategory(id));
};


useEffect(() => {
  dispatch(fetchSubCategories())
},[dispatch])





  return (
    <div className='dark:text-amber-50'>




      <div className='flex gap-[70px] mt-[40px] ml-[20px] font-bold'>
          <Link to={'/categories'}>
            <button className="w-[120px] dark:bg-gray-900 bg-[#eff2fc] h-[40px] flex items-center justify-center hover:bg-[#DBEAFE] hover:text-[#1D4ED8] rounded">Categories</button>
          </Link>
          <Link to={'/brand'}>
            <button className="w-[120px] dark:bg-gray-900 bg-[#eff2fc] h-[40px] flex items-center justify-center hover:bg-[#DBEAFE] hover:text-[#1D4ED8] rounded">Brands</button>
          </Link>
          <Link to={'/banners'}>
            <button className="w-[120px] dark:bg-gray-900 bg-[#eff2fc] h-[40px] flex items-center justify-center hover:bg-[#DBEAFE] hover:text-[#1D4ED8] rounded">Banners</button>
          </Link>
        </div>




    <div className='flex justify-around mt-[50px]'>

       <div className=' w-[40%] h-[600px] mb-[20px]'>

         <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-[10px] p-[30px] w-full max-w-[500px] cursor-pointer hover:border-[gray] transition">
      <div className="bg-gray-100 rounded-full p-[10px] mb-[15px]">
        <CloudUploadIcon sx={{ fontSize: 45, color: 'black' }} />
      </div>
      <span className="text-[black] text-[16px] font-medium underline mb-[5px]">
        Click to upload or drag and drop
      </span>
      <p className="text-[#6C737F] text-[14px]">
        (SVG, JPG, PNG, or gif maximum 900×400)
      </p>
      <input type="file" className="hidden" />
         </label>


         <div className='w-[480px] flex items-center h-[60px] mt-[20px] rounded bg-[#F5F5F5]'>
          <h1 className='ml-[10px]'>Image</h1>
          <h1 className='ml-[45px]'>File name</h1>
          <h1 className='ml-[240px]'>Action</h1>
         </div>



         <div className='mt-[3px] '>
          {subCategories.slice(0,5).map((e) => {
          return (
            <div key={e.id}>
              

              <div className='flex justify-between  gap-[10px] items-center pt-[10px]'>
              <div className='flex gap-[20px]'>
                <img src={img1} alt="" />
              <h1><b>{e.subCategoryName}</b></h1>
              </div>

              <div onClick={() => handleDelete(e.id)}>
                <DeleteOutlineOutlinedIcon  />
              </div>
              </div>

          </div>
          )
        })}
         </div>


          <div className="w-[485px] mt-[50px] border border-gray-300 rounded-[10px] p-[20px] bg-white shadow mb-[30px]">
            <TextField
                       label="Brand name"
                       variant="outlined"
                       fullWidth
                       sx={{ marginTop: '20px', maxWidth: '500px' }}
                   />

         </div>


   

        

       </div>





         <div className=' w-[40%] h-[600px] '>
          
         <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-[10px] p-[30px] w-full max-w-[500px] cursor-pointer hover:border-[gray] transition">
      <div className="bg-gray-100 rounded-full p-[10px] mb-[15px]">
        <CloudUploadIcon sx={{ fontSize: 45, color: 'black' }} />
      </div>
      <span className="text-[black] text-[16px] font-medium underline mb-[5px]">
        Click to upload or drag and drop
      </span>
      <p className="text-[#6C737F] text-[14px]">
        (SVG, JPG, PNG, or gif maximum 900×400)
      </p>
      <input type="file" className="hidden" />
        </label>



         <div className='w-[480px] flex items-center h-[60px] mt-[20px] rounded bg-[#F5F5F5]'>
          <h1 className='ml-[10px]'>Image</h1>
          <h1 className='ml-[45px]'>File name</h1>
          <h1 className='ml-[240px]'>Action</h1>
         </div>



         <div className='mt-[3px] '>
          {subCategories.slice(0,1).map((e) => {
          return (
            <div key={e.id}>
              

              <div className='flex justify-between  gap-[10px] items-center pt-[10px]'>
              <div className='flex gap-[20px]'>
                <img src={img1} alt="" />
              <h1><b>{e.subCategoryName}</b></h1>
              </div>
              <DeleteOutlineOutlinedIcon />
              </div>

          </div>
          )
        })}
         </div>



           <div style={{ width: 480, padding: 20, borderRadius: 8, boxShadow: "0 0 10px rgba(0,0,0,0.1)", marginTop:9 }}>
      {/* Categories */}
      <FormControl fullWidth margin="normal">
        <InputLabel>Categories</InputLabel>
        <Select
          value={category}
          label="Categories"
          onChange={(e) => setCategory(e.target.value)}
        >
          <MenuItem value="music">iPhone</MenuItem>
          <MenuItem value="video">Samsung</MenuItem>
          <MenuItem value="books">Xiaomi</MenuItem>
        </Select>
      </FormControl>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          border: "1px solid #ccc",
          borderRadius: 6,
          padding: "10px 14px",
          marginTop: 16,
          color: "#555",
        }}
      >
        <span>05d/23h/59m/35s</span>
        <AccessTimeIcon />
      </div>

      {/* Title */}
      <TextField
        label="Title"
        variant="outlined"
        fullWidth
        margin="normal"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      {/* Save Button */}
      <Button
        variant="contained"
        fullWidth
        sx={{ mt: 2, textTransform: "none", borderRadius: 1 }}
        onClick={handleSave}
      >
        Save
      </Button>
    </div>

        

        










       </div>















</div>

















    </div>
  )
}

export default Banners