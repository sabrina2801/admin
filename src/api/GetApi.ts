import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { AxiosS } from "../utils/token";

///// Categories
export const fetchCategories = createAsyncThunk(
  "category/fetchCategories",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await AxiosS.get(`/Category/get-categories`);
      return data.data || [];
    } catch (err) {
      return rejectWithValue(err.message );
    }
  }
);

export const deleteCategories = createAsyncThunk(
  "category/deleteCategories",
  async (id, { rejectWithValue, dispatch }) => {
    try {
      const response = await AxiosS.delete(`/Category/delete-category?id=${id}`);
      dispatch(fetchCategories());
      return { id, status: response.status };
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

///// Products
export const fetchProducts = createAsyncThunk(
  "category/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await AxiosS.get(`/Product/get-products`);
      return data.data.products || [];
    } catch (err) {
      return rejectWithValue(err.message || "Failed to fetch products");
    }
  }
);

export const deleteProducts = createAsyncThunk(
  "category/deleteProducts",
  async (id, { rejectWithValue, dispatch }) => {
    try {
      const response = await AxiosS.delete(`/Product/delete-product?id=${id}`);
      dispatch(fetchProducts());
      return { id, status: response.status };
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

///// UserProfile
export const fetchUserProfile = createAsyncThunk(
  "category/fetchUserProfile",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await AxiosS.get(`/UserProfile/get-user-profiles`);
      return data.data || [];
    } catch (err) {
      return rejectWithValue(err.message );
    }
  }
);

export const deleteUserProfile = createAsyncThunk(
  "category/deleteUserProfile",
  async (id, { rejectWithValue, dispatch }) => {
    try {
      const response = await AxiosS.delete(`/UserProfile/delete-user?id=${id}`);
      dispatch(fetchUserProfile());
      return { id, status: response.status };
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

///// SubCategories
export const fetchSubCategories = createAsyncThunk(
  "category/fetchSubCategories",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await AxiosS.get(`/SubCategory/get-sub-category`);
      if (Array.isArray(data)) return data;
      if (Array.isArray(data?.data)) return data.data;
      return [];
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const deleteSubCategory = createAsyncThunk(
  "category/deleteSubCategory",
  async (id, { rejectWithValue, dispatch }) => {
    try {
      const { data } = await AxiosS.delete(`/SubCategory/delete-sub-category?id=${id}`);
      dispatch(fetchSubCategories());
      return data.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const addSubCategory = createAsyncThunk(
  "category/addSubCategory",
  async (subCategoryName, { rejectWithValue, dispatch }) => {
    try {
      const { data } = await AxiosS.post(`/SubCategory/add-sub-category`, { subCategoryName });
      dispatch(fetchSubCategories());
      return data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

///// Colors
export const fetchColor = createAsyncThunk(
  "category/fetchColor",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await AxiosS.get(`/Color/get-colors`);
      return data.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

///// Brands
export const fetchBrand = createAsyncThunk(
  "category/fetchBrand",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await AxiosS.get(`/Brand/get-brands`);
      return data.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const deleteBrand = createAsyncThunk(
  "category/deleteBrand",
  async (id, { rejectWithValue, dispatch }) => {
    try {
      const response = await AxiosS.delete(`/Brand/delete-brand?id=${id}`);
      dispatch(fetchBrand());
      return { id, status: response.status };
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const deleteColore = createAsyncThunk(
  "category/deleteColore",
  async (id, { rejectWithValue, dispatch }) => {
    try {
      const response = await AxiosS.delete(`/Color/delete-color?id=${id}`);
      dispatch(fetchColor());
      return { id, status: response.status };
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const addBrand = createAsyncThunk(
  "category/addBrand",
  async (brandName, { rejectWithValue, dispatch }) => {
    try {
      const { data } = await AxiosS.post(`/Brand/add-brand?BrandName=${brandName}`);
      dispatch(fetchBrand());
      return data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const editBrand = createAsyncThunk(
  "category/editBrand",
  async ({ id, brandName }, { rejectWithValue, dispatch }) => {
    try {
      const { data } = await AxiosS.put(`/Brand/update-brand?Id=${id}&BrandName=${brandName}`);
      dispatch(fetchBrand());
      return data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);




export const addCategories = createAsyncThunk(
  "category/addCategories",
  async ({ categoryName, categoryImage }, { rejectWithValue, dispatch }) => {
    try {
      const formData = new FormData();
      formData.append("CategoryName", categoryName);
      formData.append("CategoryImage", categoryImage);

      const { data } = await AxiosS.post(`/Category/add-category`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      dispatch(fetchCategories());
      return data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const editCategories = createAsyncThunk(
  "category/editCategories",
  async ({ id, categoryName, categoryImage }, { rejectWithValue, dispatch }) => {
    try {
      const formData = new FormData();
      formData.append("Id", Number(id)); 
      formData.append("CategoryName", categoryName);
      if (categoryImage) {
        formData.append("CategoryImage", categoryImage);
      }

      console.log("FormData entries:");
      for (let pair of formData.entries()) console.log(pair[0], pair[1]);

      const { data } = await AxiosS.put(`/Category/update-category`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      dispatch(fetchCategories());
      return data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);







const initialState = {
  brands: [],
  colors: [],
  categories: [],
  products: [],
  subCategories: [],
  userProfile: [],
  loading: false,
  error: null,
  deletedSubCategoryId: null,
};

const categorySlice = createSlice({
  name: "category",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Categories
      .addCase(fetchCategories.pending, (state) => { state.loading = true; })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteCategories.fulfilled, (state, action) => {
        state.categories = state.categories.filter(cat => cat.id !== action.payload.id);
      })

      // Products
      .addCase(fetchProducts.pending, (state) => { state.loading = true; })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteProducts.fulfilled, (state, action) => {
        state.products = state.products.filter(prod => prod.id !== action.payload.id);
      })

      // SubCategories
      .addCase(fetchSubCategories.pending, (state) => { state.loading = true; })
      .addCase(fetchSubCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.subCategories = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchSubCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteSubCategory.fulfilled, (state, action) => {
        state.subCategories = state.subCategories.filter(sub => sub.id !== action.payload.id);
        state.deletedSubCategoryId = action.payload.id;
      })
      .addCase(addSubCategory.fulfilled, (state, action) => {
        state.subCategories.push(action.payload);
      })

      // UserProfile
      .addCase(fetchUserProfile.pending, (state) => { state.loading = true; })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.userProfile = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteUserProfile.fulfilled, (state, action) => {
        state.userProfile = state.userProfile.filter(user => user.id !== action.payload.id);
      })

      // Colors
      .addCase(fetchColor.fulfilled, (state, action) => {
        state.colors = action.payload || [];
      })

      // Brands
      .addCase(fetchBrand.fulfilled, (state, action) => {
        state.brands = action.payload || [];
      })
      .addCase(deleteBrand.fulfilled, (state, action) => {
        state.brands = state.brands.filter(brand => brand.id !== action.payload.id);
      })
      .addCase(addBrand.fulfilled, (state, action) => {
        state.brands.push(action.payload);
      })
      .addCase(editBrand.fulfilled, (state, action) => {
        const updatedBrand = action.payload;
        const index = state.brands.findIndex(brand => brand.id === updatedBrand.id);
        if (index !== -1) {
          state.brands[index] = updatedBrand;
        }
      })
      .addCase(deleteColore.fulfilled, (state, action) => {
        state.brands = state.brands.filter(brand => brand.id !== action.payload.id);
      })
      .addCase(addCategories.fulfilled, (state, action) => {
  state.categories.push(action.payload);
})
.addCase(editCategories.fulfilled, (state, action) => {
  const updatedCategory = action.payload;
  const index = state.categories.findIndex(cat => cat.id === updatedCategory.id);
  if (index !== -1) {
    state.categories[index] = updatedCategory;
  }
})

  },
});

export default categorySlice.reducer;