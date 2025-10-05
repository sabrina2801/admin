import React, { useEffect, useState } from "react";
import Button from "@mui/material/Button";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchCategories,
  addCategories,
  deleteCategories,
  editCategories, // ✅ импортируем editCategories
} from "../api/GetApi";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import { Pagination } from "antd";
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import DialogActions from "@mui/material/DialogActions";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";

const Categories = () => {
  const dispatch = useDispatch();
  const { categories = [] } = useSelector((state) => state.category);

  const [open, setOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false); // ✅ для модалки редактирования
  const [categoryName, setCategoryName] = useState("");
  const [categoryImage, setCategoryImage] = useState(null);
  const [editingCategory, setEditingCategory] = useState(null); // ✅ текущая редактируемая категория

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleClickOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setCategoryName("");
    setCategoryImage(null);
  };

  // ✅ Обработчики для редактирования
  const handleEditOpen = (category) => {
    setEditingCategory(category);
    setCategoryName(category.categoryName);
    setCategoryImage(null); // файл не предзаполняем — только новое изображение
    setEditOpen(true);
  };

  const handleEditClose = () => {
    setEditOpen(false);
    setEditingCategory(null);
    setCategoryName("");
    setCategoryImage(null);
  };

  const handleImageChange = (e) => {
    setCategoryImage(e.target.files[0]);
  };

  const handleCreateCategory = () => {
    if (!categoryName || !categoryImage) return;
    dispatch(addCategories({ categoryName, categoryImage }));
    handleClose();
  };

  // ✅ Сохранение редактирования
  const handleSaveEdit = () => {
    if (!editingCategory) return;
    dispatch(editCategories({ id: editingCategory.id, categoryName, categoryImage }));
    handleEditClose();
  };

  const onPageChange = (page) => setCurrentPage(page);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = categories.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="dark:text-amber-50">
      {/* ✅ Модалка создания */}
      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        PaperProps={{
          sx: {
            width: "560px",
            height: "390px",
            maxWidth: "90%",
            borderRadius: "10px",
            padding: "30px",
          },
        }}
      >
        <h1 className="text-[20px]">
          <b>Add category</b>
        </h1>

        <TextField
          label="Category name"
          variant="outlined"
          value={categoryName}
          onChange={(e) => setCategoryName(e.target.value)}
          sx={{
            width: "500px",
            marginTop: "20px",
            "& .MuiInputBase-root": { height: "48px" },
            "& input": { height: "48px" },
          }}
        />

        <label className="flex flex-col items-center ml-[25px] mt-[20px] justify-center border-2 border-dashed border-gray-300 rounded-[10px] w-[450px] h-[250px] cursor-pointer hover:border-[gray] transition">
          <div className="bg-gray-100 rounded-full p-[10px] mb-[15px]">
            <CloudUploadIcon sx={{ fontSize: 40, color: "black" }} />
          </div>
          <span className="text-[black] text-[15px] font-medium underline mb-[5px]">
            Click to upload or drag and drop
          </span>
          <p className="text-[#6C737F] text-[10px]">
            (SVG, JPG, PNG, or GIF maximum 900×400)
          </p>
          <input type="file" className="hidden" onChange={handleImageChange} />
        </label>

        <DialogActions sx={{ marginTop: "30px" }}>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleCreateCategory} variant="contained">
            Create
          </Button>
        </DialogActions>
      </Dialog>

      {/* ✅ Модалка редактирования */}
      <Dialog
        open={editOpen}
        onClose={handleEditClose}
        PaperProps={{
          sx: {
            width: "560px",
            height: "390px",
            maxWidth: "90%",
            borderRadius: "10px",
            padding: "30px",
          },
        }}
      >
        <h1 className="text-[20px]">
          <b>Edit category</b>
        </h1>

        <TextField
          label="Category name"
          variant="outlined"
          value={categoryName}
          onChange={(e) => setCategoryName(e.target.value)}
          sx={{
            width: "500px",
            marginTop: "20px",
            "& .MuiInputBase-root": { height: "48px" },
            "& input": { height: "48px" },
          }}
        />

        <label className="flex flex-col items-center ml-[25px] mt-[20px] justify-center border-2 border-dashed border-gray-300 rounded-[10px] w-[450px] h-[250px] cursor-pointer hover:border-[gray] transition">
          <div className="bg-gray-100 rounded-full p-[10px] mb-[15px]">
            <CloudUploadIcon sx={{ fontSize: 40, color: "black" }} />
          </div>
          <span className="text-[black] text-[15px] font-medium underline mb-[5px]">
            Click to upload or drag and drop (optional)
          </span>
          <p className="text-[#6C737F] text-[10px]">
            (SVG, JPG, PNG, or GIF maximum 900×400)
          </p>
          <input type="file" className="hidden" onChange={handleImageChange} />
        </label>

        <DialogActions sx={{ marginTop: "30px" }}>
          <Button onClick={handleEditClose}>Cancel</Button>
          <Button onClick={handleSaveEdit} variant="contained">
            Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* Навигация */}
      <div className="flex justify-between ">
        <div className="flex gap-[70px] mt-[40px] ml-[20px] font-bold">
          <Link to={"/categories"}>
            <button className="w-[120px] bg-[#eff2fc] h-[40px] flex items-center dark:bg-gray-900 justify-center hover:bg-[#DBEAFE] hover:text-[#1D4ED8] rounded">
              Categories
            </button>
          </Link>
          <Link to={"/brand"}>
            <button className="w-[120px] bg-[#eff2fc] h-[40px] flex items-center dark:bg-gray-900 justify-center hover:bg-[#DBEAFE] hover:text-[#1D4ED8] rounded">
              Brands
            </button>
          </Link>
          <Link to={"/banners"}>
            <button className="w-[120px] bg-[#eff2fc] h-[40px] flex items-center dark:bg-gray-900 justify-center hover:bg-[#DBEAFE] hover:text-[#1D4ED8] rounded">
              Banners
            </button>
          </Link>
        </div>

        <div className="mt-[40px] mr-[40px]">
          <Button onClick={handleClickOpen} sx={{ width: "150px" }} variant="contained">
            + Add New
          </Button>
        </div>
      </div>

      {/* Список категорий */}
      <div className="flex justify-around gap-[50px] mt-[50px] flex-wrap ">
        {currentItems.map((e) => (
          <div
            className="border rounded shadow border-gray-300 w-[220px] h-[170px] px-4 py-4"
            key={e.id}
          >
            <div className="flex gap-[90px]">
              <img
                src={`http://37.27.29.18:8002/images/${e.categoryImage}`}
                alt="CategoryImage"
                className="w-[80px] h-[80px]"
              />
              <div className="flex gap-[10px] ml-[-30px]">
                <EditOutlinedIcon
                  sx={{ color: "#2563EB", cursor: "pointer" }}
                  onClick={() => handleEditOpen(e)} // ✅ Открыть редактирование
                />
                <DeleteOutlineOutlinedIcon
                  onClick={() => dispatch(deleteCategories(e.id))}
                  sx={{ color: "red", cursor: "pointer" }}
                />
              </div>
            </div>
            <h1 className="mt-[30px]">{e.categoryName}</h1>
          </div>
        ))}
      </div>

      {/* Пагинация */}
      <div className="flex justify-center mt-[80px]">
        <Pagination
          current={currentPage}
          pageSize={itemsPerPage}
          total={categories.length}
          onChange={onPageChange}
          showSizeChanger={false}
        />
      </div>
    </div>
  );
};

export default Categories;