import React, { useEffect, useState } from 'react';
import Button from '@mui/material/Button';
import { SearchOutlined } from '@mui/icons-material';
import { MenuItem, Select, InputLabel, FormControl } from "@mui/material";
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import { useDispatch, useSelector } from 'react-redux';
import { deleteUserProfile, fetchUserProfile } from '../api/GetApi';
import { Table } from 'antd';

const Orders = () => {
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(7);

  const dispatch = useDispatch();
  const { userProfile = [] } = useSelector((state: any) => state.category);

  useEffect(() => {
    dispatch(fetchUserProfile());
  }, [dispatch]);

  const filteredData = userProfile.filter((user: any) => {
    const matchesSearch = user.userName.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category ? user.userRoles.some((role: any) => role.name === category) : true;
    return matchesSearch && matchesCategory;
  });

  const columns = [
    {
      title: <span style={{ fontWeight: 'bold' }}>Username</span>,
      dataIndex: "userName",
      key: "userName",
    },
    {
      title: "Payment status",
      key: "paymentStatus",
      render: (record) => (
        <div className='bg-[#C4F8E2] rounded shadow w-[70px] p-1 text-center text-[#06A561]'>{record.paymentStatus ? "Paid" : "Unpaid"}</div>
      ),
    },
    {
      title: "Order Status",
      key: "orderStatus",
      render: (record) => (
        <div className='bg-[#5A607F] rounded shadow w-[70px] p-1 text-center text-[white]'>{record.orderStatus ? "Ready" : "Shipped"}</div>
      ),
    },
    {
      title: "Roles",
      key: "roles",
      render: (record) => record.userRoles.map((role) => role.name).join(", "),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => {
        console.log(record);
        return (
          <div className="flex gap-2 items-center">
            <EditOutlinedIcon sx={{ color: '#2563EB', cursor: 'pointer' }} />
            <DeleteOutlineOutlinedIcon
              sx={{ color: '#2563EB', cursor: 'pointer' }}
              onClick={() => dispatch(deleteUserProfile(record.userId))}
            />
          </div>
        )
      }
    },
  ];

  return (
    <>
      <div className='flex items-center justify-between px-10 mt-5'>
        <h1 className='text-[25px] font-bold dark:text-white'>Orders</h1>
        <Button sx={{ width: '150px', height: '40px' }} variant="contained">+ Add New</Button>
      </div>

      <div className="flex items-center gap-6 px-10 mt-8">
        <div className="relative w-[270px]">
          <input
            type="text"
            placeholder="Search..."
            className="w-full h-[47px] pl-11 pr-4 rounded-md border border-gray-300 focus:outline-none focus:border-[#b9b9f5] focus:ring-1 focus:ring-[#8e8ef9] transition-colors duration-200 dark:placeholder:text-white dark:bg-gray-800 dark:text-white"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <SearchOutlined className="absolute left-3 top-1/2 -translate-y-1/2 text-lg dark:text-white" />
        </div>

        <div className="w-[270px]">
          <FormControl
            fullWidth
            sx={{
              height: 47,
              borderRadius: '6px'
            }}
          >
            <InputLabel sx={{ marginTop: '-5px' }}>Categories</InputLabel>
            <Select
              value={category}
              label="Categories"
              onChange={(e) => setCategory(e.target.value)}
              sx={{
                height: 47,
                display: 'flex',
                alignItems: 'center'
              }}
            >
              <MenuItem value="Admin">Admin</MenuItem>
              <MenuItem value="User">User</MenuItem>
              <MenuItem value="SuperAdmin">SuperAdmin</MenuItem>
            </Select>
          </FormControl>
        </div>
      </div>

      <div className="px-10 mt-10 dark:bg-gray-800">
        <Table
          className='dark:bg-gray-800 dark:text-white dark:[&_thead_th]:bg-gray-700 dark:[&_thead_th]:text-white dark:[&_tbody_tr]:bg-gray-800 dark:[&_tbody_tr:hover]:bg-gray-700 dark:[&_td]:text-gray-200 dark:[&_td]:border-gray-700 rounded-lg'
          columns={columns}
          dataSource={filteredData}
          rowKey="id"
          pagination={{
            current: currentPage,
            pageSize: pageSize,
            total: filteredData.length,
            onChange: (page, size) => {
              setCurrentPage(page);
              setPageSize(size);
            },
            showSizeChanger: true,
            pageSizeOptions: ["5", "15", "20", "25"],
          }}
        />
      </div>
    </>
  );
}

export default Orders;
