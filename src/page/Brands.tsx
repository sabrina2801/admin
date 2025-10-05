import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchBrand, deleteBrand, addBrand, editBrand, } from '../api/GetApi';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';

const Brands = () => {
  const dispatch = useDispatch();
  const { brands = [] } = useSelector((state) => state.category);
  const [brandName, setBrandName] = useState('');
  const [editingBrand, setEditingBrand] = useState(null);
  const [editName, setEditName] = useState('');
  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    dispatch(fetchBrand());
  }, [dispatch]);

  const handleAddBrand = (e) => {
    e.preventDefault();
    if (brandName.trim()) {
      dispatch(addBrand(brandName));
      setBrandName('');
    }
  };

  const handleEdit = (brand) => {
    setEditingBrand(brand);
    setEditName(brand.brandName);
    setOpenModal(true);
  };

  const handleSaveEdit = () => {
    if (editName.trim() && editingBrand) {
      dispatch(editBrand({ id: editingBrand.id, brandName: editName }));
      setOpenModal(false);
      setEditingBrand(null);
      setEditName('');
    }
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setEditingBrand(null);
    setEditName('');
  };


  const modalStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
    borderRadius: 2,
  };

  return (
    <div className='dark:text-amber-50'>

      <div className='flex gap-[70px] mt-[40px] ml-[20px] font-bold'>
        <Link to={'/categories'}>
          <button className="w-[120px] dark:bg-gray-900 bg-[#eff2fc] h-[40px] flex items-center justify-center hover:bg-[#DBEAFE] hover:text-[#1D4ED8] rounded">
            Categories
          </button>
        </Link>
        <Link to={'/brand'}>
          <button className="w-[120px] dark:bg-gray-900 bg-[#eff2fc] h-[40px] flex items-center justify-center hover:bg-[#DBEAFE] hover:text-[#1D4ED8] rounded">
            Brands
          </button>
        </Link>
        <Link to={'/banners'}>
          <button className="w-[120px] dark:bg-gray-900 bg-[#eff2fc] h-[40px] flex items-center justify-center hover:bg-[#DBEAFE] hover:text-[#1D4ED8] rounded">
            Banners
          </button>
        </Link>
      </div>


      <div className='flex justify-around ml-[3%] mt-[50px]'>

        <div className='w-[38%] h-[500px]'>
          <div className='flex gap-[315px] text-[#5A607F]'>
            <h1><b>Brands</b></h1>
            <h1><b>Action</b></h1>
          </div>


          {brands.map((e) => (
            
            <div className='leading-[40px] flex justify-between pt-[25px]' key={e.id}>
              
              <div>
                
                <h1>{e.brandName}</h1>
                 <hr className='text-gray-300' />
              </div>
              <div className='flex gap-[20px]'>
                <EditOutlinedIcon
                  sx={{ color: '#2563EB', cursor: 'pointer' }}
                  onClick={() => handleEdit(e)}
                />
                <DeleteOutlineOutlinedIcon
                  onClick={() => dispatch(deleteBrand(e.id))}
                  sx={{ color: '#F04438', cursor: 'pointer' }}
                />
              </div>
            </div>
          ))}
          <hr className='text-gray-300' />
        </div>

        <div className='w-[50%] border border-gray-200 rounded h-[230px]'>
          <h1 className='text-[20px] ml-[30px] pt-[25px]'><b>Add new brand</b></h1>
          <TextField
            label="Brand name"
            variant="outlined"
            fullWidth
            value={brandName}
            onChange={(e) => setBrandName(e.target.value)}
            sx={{ marginTop: '20px', maxWidth: '500px', marginLeft: '30px' }}
          />
          <Button
            onClick={handleAddBrand}
            sx={{ marginLeft: '340px', width: '190px', height: '45px', marginTop: '20px' }}
            variant="contained"
          >
            Create
          </Button>
        </div>
      </div>


      <Modal
        open={openModal}
        onClose={handleCloseModal}
        aria-labelledby="edit-brand-modal"
        aria-describedby="modal-to-edit-brand-name"
      >
        <Box sx={modalStyle}>
          <h2 id="edit-brand-modal" className="text-xl font-bold mb-4">Edit Brand</h2>
          <TextField
            fullWidth
            label="Brand Name"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            variant="outlined"
            sx={{ mb: 2 }}
          />
          <div className="flex justify-end gap-2">
            <Button onClick={handleCloseModal} variant="outlined" color="secondary">
              Cancel
            </Button>
            <Button onClick={handleSaveEdit} variant="contained" color="primary">
              Save
            </Button>
          </div>
        </Box>
      </Modal>
    </div>
  );
};

export default Brands;