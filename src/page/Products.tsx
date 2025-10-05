import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Table } from 'antd';
import { SearchOutlined } from '@mui/icons-material';
import { MenuItem, Select, InputLabel, FormControl } from "@mui/material";
import { deleteProducts, fetchProducts } from '../api/GetApi';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';




const Products = () => {
  const dispatch = useDispatch();
  const products = useSelector(state => state.category.products);

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(2);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);


  const filteredProducts = products
    ?.filter(item =>
      item?.productName?.toLowerCase().includes(search.toLowerCase())
    )
    ?.filter(item =>
      category ? item?.categoryName === category : true
    );
const columns = [
  {
    title: 'Image',
    dataIndex: 'image',
    key: 'image',
    render: image => (
      <img
        src={`http://37.27.29.18:8002/images/${image}`}
        alt={image}
        style={{ width: 60, height: 60, objectFit: 'cover' }}
      />
    ),
  },
  {
    title: 'Product Name',
    dataIndex: 'productName',
    key: 'productName',
    render: text => <b>{text}</b>,
  },
  {
    title: 'Category',
    dataIndex: 'categoryName',
    key: 'categoryName',
  },
  {
    title: 'Price',
    dataIndex: 'price',
    key: 'price',
    render: price => <span>{price} ₽</span>,
  },
{
  title: 'Action',
  key: 'action',
  render: (_, record) => (
    <div style={{ display: 'flex', gap: '10px' }}>
      <EditOutlinedIcon
        style={{ cursor: 'pointer', color: '#1E5EFF' }}
        
      />
      <DeleteOutlineOutlinedIcon onClick={() => dispatch(deleteProducts(record.id))}
        style={{ cursor: 'pointer', color: 'red' }}
        
      />
    </div>
  ),
}

];

  return (
    <div >

       <div className='flex items-center justify-between px-10 mt-[30px]'>
              <h1 className='text-[25px] font-bold dark:text-white'>Products</h1>

              <Link to={'/AddProducts'}>
              <Button sx={{width:'150px', height:'40px'}} variant="contained">+ Add New</Button>
              </Link>

            </div>

      <div className="flex items-center gap-6 px-10 mt-8">
        <div className="relative w-[270px]">
          <input
            type="text"
            placeholder="Search..."
            className="w-full h-[47px] pl-11 pr-4 rounded-md  border border-gray-300 focus:outline-none focus:border-[#b9b9f5] focus:ring-1 focus:ring-[#8e8ef9] transition-colors duration-200 dark:placeholder:text-white"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <SearchOutlined className="absolute left-3 top-1/2 -translate-y-1/2 text-lg dark:text-white" />
        </div>

        <div className="w-[270px]">
          <FormControl
            fullWidth
            sx={{
              height: 47,
              borderRadius: '6px',
              border:'1px solid #ede9e9'
            }}
          >
            <InputLabel sx={{ marginTop: '-5px' }}>Newest</InputLabel>
            <Select
              value={category}
              label="Categories"
              onChange={e => setCategory(e.target.value)}
              sx={{
                height: 47,
                display: 'flex',
                alignItems: 'center'
              }}
            >
              <MenuItem value="">All</MenuItem>
              {[...new Set(products?.map(p => p.categoryName))].map(e => (
                <MenuItem key={e} value={e}>{e}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </div>
      </div>


      <div className='px-10 mt-10'>

      <Table
        columns={columns}
        dataSource={filteredProducts || []}
        rowKey="id"
        pagination={{
          current: currentPage,
          pageSize: pageSize,
          total: filteredProducts?.length,
          onChange: (page, size) => {
            setCurrentPage(page);
            setPageSize(size);
          },
          showSizeChanger: true,
          pageSizeOptions: ['5', '10', '20', '50'],
        }}
      />
      </div>



    </div>
  );
};

export default Products;
