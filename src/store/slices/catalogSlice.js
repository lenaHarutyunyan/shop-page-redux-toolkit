import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { createSelector } from "reselect";

const API_URL = "http://localhost:3001/catalog";

const generateSlug = (text) => {
  const map = {
    а: "a", б: "b", в: "v", г: "g", д: "d",
    е: "e", ё: "e", ж: "zh", з: "z", и: "i",
    й: "y", к: "k", л: "l", м: "m", н: "n",
    о: "o", п: "p", р: "r", с: "s", т: "t",
    у: "u", ф: "f", х: "h", ц: "c", ч: "ch",
    ш: "sh", щ: "sch", ь: "", ы: "y", ъ: "",
    э: "e", ю: "yu", я: "ya",
  };
  

  return text
    .toLowerCase()
    .trim()
    .split("")
    .map(c => map[c] ?? c)
    .join("")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
};

export const fetchCatalog = createAsyncThunk(
  "catalog/fetchCatalog",
  async () => {
    const res = await fetch(API_URL);
    const json = await res.json();
    return json?.data || [];
  }
);

export const saveCatalog = createAsyncThunk(
  "catalog/saveCatalog",
  async (data) => {
    const res = await fetch(API_URL, {
      method: "PUT",
      headers: {    'Content-Type': 'application/json; charset=UTF-8'},
      body: JSON.stringify({ data }),
    });
    const json = await res.json();
    return json?.data || [];
  }
);

export const addCategory = createAsyncThunk(
  "catalog/addCategory",
  async ({ genderKey, name, image }, { getState, dispatch, rejectWithValue }) => {
    if (!name) return rejectWithValue("Название категории обязательно");

    const data = structuredClone(getState().catalog.catalog.data);
    const gender = data.find(g => g.genderKey === genderKey);
    if (!gender) return data;

    const normalized = name.trim().toLowerCase();
    if (gender.categories.some(c => c.name.trim().toLowerCase() === normalized)) {
      return rejectWithValue("Такая категория уже существует");
    }

    gender.categories.push({
      id: Date.now(),
      name: name.trim(),
      slug: generateSlug(name),
      image: image || null,
      subcategories: [],
    });

    return await dispatch(saveCatalog(data)).unwrap();
  }
);

export const addSubcategory = createAsyncThunk(
  "catalog/addSubcategory",
  async ({ genderKey, categoryId, name }, { getState, dispatch, rejectWithValue }) => {
    if (!name) return rejectWithValue("Название подкатегории обязательно");

    const data = structuredClone(getState().catalog.catalog.data);
    const gender = data.find(g => g.genderKey === genderKey);
    const category = gender?.categories.find(c => c.id === categoryId);
    if (!category) return data;

    const normalized = name.trim().toLowerCase();
    if (category.subcategories.some(s => s.name.trim().toLowerCase() === normalized)) {
      return rejectWithValue("Такая подкатегория уже существует");
    }

    category.subcategories.push({
      id: Date.now(),
      name: name.trim(),
      slug: generateSlug(name),
      products: [],
    });

    return await dispatch(saveCatalog(data)).unwrap();
  }
);

export const addProduct = createAsyncThunk(
  "catalog/addProduct",
  async ({ genderKey, categoryId, subcategoryId, product }, { getState, dispatch, rejectWithValue }) => {
    const data = structuredClone(getState().catalog.catalog.data);
    const gender = data.find(g => g.genderKey === genderKey);
    const category = gender?.categories.find(c => c.id === categoryId);
    const sub = category?.subcategories.find(s => s.id === subcategoryId);
    if (!sub) return data;

    const article = product.article.trim().toLowerCase();
    if (sub.products.some(p => p.article.trim().toLowerCase() === article)) {
      return rejectWithValue("Продукт с таким артикулом уже существует");
    }

    sub.products.push({
      id: Date.now(),
      article: product.article.trim(),
      price: Number(product.price),
      image: product.image || null,
    });

    return await dispatch(saveCatalog(data)).unwrap();
  }
);


export const updateCategory = createAsyncThunk(
  "catalog/updateCategory",
  async ({ genderKey, categoryId, name, image }, { getState, dispatch }) => {
    const data = structuredClone(getState().catalog.catalog.data);
    const gender = data.find(g => g.genderKey === genderKey);
    const category = gender?.categories.find(c => c.id === categoryId);
    if (!category) return data;

    category.name = name.trim();
    category.slug = generateSlug(name);
    category.image = image ?? category.image;

    return await dispatch(saveCatalog(data)).unwrap();
  }
);

export const updateSubcategory = createAsyncThunk(
  "catalog/updateSubcategory",
  async ({ genderKey, categoryId, subcategoryId, name }, { getState, dispatch }) => {
    const data = structuredClone(getState().catalog.catalog.data);
    const gender = data.find(g => g.genderKey === genderKey);
    const category = gender?.categories.find(c => c.id === categoryId);
    const sub = category?.subcategories.find(s => s.id === subcategoryId);
    if (!sub) return data;

    sub.name = name.trim();
    sub.slug = generateSlug(name);

    return await dispatch(saveCatalog(data)).unwrap();
  }
);

export const updateProduct = createAsyncThunk(
  "catalog/updateProduct",
  async ({ genderKey, categoryId, subcategoryId, productId, product }, { getState, dispatch }) => {
    const data = structuredClone(getState().catalog.catalog.data);
    const gender = data.find(g => g.genderKey === genderKey);
    const category = gender?.categories.find(c => c.id === categoryId);
    const sub = category?.subcategories.find(s => s.id === subcategoryId);
    const item = sub?.products.find(p => p.id === productId);
    if (!item) return data;

    item.article = product.article.trim();
    item.price = Number(product.price);
    item.image = product.image ?? item.image;

    return await dispatch(saveCatalog(data)).unwrap();
  }
);

export const deleteCategory = createAsyncThunk(
  "catalog/deleteCategory",
  async ({ genderKey, categoryId }, { getState, dispatch }) => {
    const data = structuredClone(getState().catalog.catalog.data);
    const gender = data.find(g => g.genderKey === genderKey);
    gender.categories = gender.categories.filter(c => c.id !== categoryId);
    return await dispatch(saveCatalog(data)).unwrap();
  }
);

export const deleteSubcategory = createAsyncThunk(
  "catalog/deleteSubcategory",
  async ({ genderKey, categoryId, subcategoryId }, { getState, dispatch }) => {
    const data = structuredClone(getState().catalog.catalog.data);
    const gender = data.find(g => g.genderKey === genderKey);
    const category = gender?.categories.find(c => c.id === categoryId);
    category.subcategories = category.subcategories.filter(s => s.id !== subcategoryId);
    return await dispatch(saveCatalog(data)).unwrap();
  }
);
export const deleteProduct = createAsyncThunk(
  "catalog/deleteProduct",
  async ({ genderKey, categoryId, subcategoryId, productId }, { getState, dispatch }) => {
    const data = structuredClone(getState().catalog.catalog.data);

    const gender = data.find(g => g.genderKey === genderKey);
    if (!gender) return;

    const category = gender.categories.find(c => c.id === categoryId);
    if (!category) return;

    const sub = category.subcategories.find(s => s.id === subcategoryId);
    if (!sub) return;

    sub.products = sub.products.filter(p => p.id !== productId);

    await dispatch(saveCatalog(data)).unwrap();

    return data;
  }
);


export const editProduct = createAsyncThunk(
  "catalog/editProduct",
  async (
    { genderKey, categoryId, subcategoryId, productId, updates },
    { getState, dispatch }
  ) => {
    const data = structuredClone(getState().catalog.catalog.data);

    const gender = data.find(g => g.genderKey === genderKey);
    if (!gender) return;

    const category = gender.categories.find(c => c.id === categoryId);
    if (!category) return;

    const sub = category.subcategories.find(s => s.id === subcategoryId);
    if (!sub) return;

    const product = sub.products.find(p => p.id === productId);
    if (!product) return;

    Object.assign(product, {
      article: updates.article ?? product.article,
      price: updates.price ?? product.price,
      image: updates.image ?? product.image,
    });

    await dispatch(saveCatalog(data)).unwrap();
    return data;
  }
);

const initialState = {
  selectedGender: null,
  selectedCategoryId: null,
  selectedSubcategoryId: null,
  editingCategory: null,
  editingSubcategory: null,
  
  editingProduct: null,
  editMode: false,
  searchQuery: "",
  priceFilter: { min: null, max: null },
  error: null,
  catalog: {
    data: [],
  },
};

const catalogSlice = createSlice({
  name: "catalog",
  initialState,
  reducers: {
    setGender: (s, a) => {
      s.selectedGender = a.payload;
      s.selectedCategoryId = null;
      s.selectedSubcategoryId = null;
    },
    setCategory: (s, a) => {
      s.selectedCategoryId = a.payload;
      s.selectedSubcategoryId = null;
    },
    setSubcategory: (s, a) => {
      s.selectedSubcategoryId = a.payload;
    },
    toggleEditMode: (s) => {
      s.editMode = !s.editMode;
    },
    setSearchQuery: (s, a) => {
      s.searchQuery = a.payload;
    },
    setPriceFilter: (s, a) => {
      s.priceFilter = a.payload;
    },
    setEditingProduct: (state, action) => {
    state.editingProduct = action.payload;
    },
    clearEditingProduct: (state) => {
      state.editingProduct = null;
    },
    setEditingCategory: (state, action) => {
      state.editingCategory = action.payload;
    },
    clearEditingCategory: (state) => {
      state.editingCategory = null;
    },
    setEditingSubcategory: (state, action) => {
      state.editingSubcategory = action.payload;
    },
    clearEditingSubcategory: (state) => {
      state.editingSubcategory = null;
    },
    clearPriceFilter: (s) => {
      s.priceFilter = { min: null, max: null };
    },
    resetFilters: (state) => {
  state.selectedGender = null;
  state.selectedCategoryId = null;
  state.selectedSubcategoryId = null;
  state.searchQuery = "";
  state.priceFilter = { min: null, max: null };
},
    clearError: (s) => {
      s.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchCatalog.fulfilled, (s, a) => {
        s.catalog.data = a.payload;
      })
      .addCase(saveCatalog.fulfilled, (s, a) => {
        s.catalog.data = a.payload;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
       if (!action.payload) return;
      state.catalog.data = action.payload;
      })
      .addCase(editProduct.fulfilled, (state, action) => {
  if (!action.payload) return;
  state.catalog.data = action.payload;
})

      .addMatcher(
        a => a.type.endsWith("/rejected"),
        (s, a) => {
          s.error = a.payload;
        }
      );
  },
});

export const {
  setGender,
  setCategory,
  setSubcategory,
  setEditingCategory,
  clearEditingCategory,
  setEditingSubcategory,
  clearEditingSubcategory,
  setEditingProduct,
  clearEditingProduct,
  toggleEditMode,
  resetFilters,
  setSearchQuery,
  setPriceFilter,
  clearPriceFilter,
  clearError,
} = catalogSlice.actions;

export default catalogSlice.reducer;

const selectCatalogState = s => s.catalog;

export const selectEditMode = s => s.catalog.editMode;

export const selectActiveGender = createSelector(
  [selectCatalogState],
  c => c.catalog.data.find(g => g.genderKey === c.selectedGender) || null
);
export const selectCategoryBySlug = (state, slug) => {
  const gender = state.catalog.catalog.data.find(
    g => g.genderKey === state.catalog.selectedGender
  );

  return gender?.categories?.find(c => c.slug === slug) || null;
};

export const selectSubcategoryBySlug = (state, slug) => {
  const category = selectActiveCategory(state);
  return category?.subcategories?.find(s => s.slug === slug) || null;
};


export const selectCategories = createSelector(
  [selectActiveGender],
  g => g?.categories || []
);

export const selectActiveCategory = createSelector(
  [selectCategories, s => s.catalog.selectedCategoryId],
  (cats, id) => cats.find(c => c.id === id) || null
);

export const selectSubcategories = createSelector(
  [selectActiveCategory],
  c => c?.subcategories || []
);
export const selectVisibleProducts = createSelector(
  [selectCatalogState],
  c => {
    const out = [];

    c.catalog.data.forEach(g => {
      if (c.selectedGender && g.genderKey !== c.selectedGender) return;

      g.categories?.forEach(cat => {
        if (c.selectedCategoryId && cat.id !== c.selectedCategoryId) return;

        cat.subcategories?.forEach(sub => {
          if (c.selectedSubcategoryId && sub.id !== c.selectedSubcategoryId) return;

          sub.products?.forEach(p => {
            if (c.priceFilter.min !== null && p.price < c.priceFilter.min) return;
            if (c.priceFilter.max !== null && p.price > c.priceFilter.max) return;
           if (c.searchQuery) {
  const q = c.searchQuery.toLowerCase();

  const matchArticle = p.article?.toLowerCase().includes(q);
  const matchCategory = cat.name?.toLowerCase().includes(q);
  const matchSubcategory = sub.name?.toLowerCase().includes(q);

  if (!matchArticle && !matchCategory && !matchSubcategory) return;
}

            out.push({
              ...p,
              _meta: {
                genderKey: g.genderKey,
                categoryId: cat.id,
                subcategoryId: sub.id,
              },
            });
          });
        });
      });
    });

    return out;
  }
);
