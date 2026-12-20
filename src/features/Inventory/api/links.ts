import api from "@/shared/api/axiosInstance";

export interface Category {
    id: string;
    name : string;
    description : string;
    isActive : boolean;
    createdAt : string;
    updatedAt : string;
}

export interface CreateCategoryRequest {
    name : string;
    description : string;
}

export interface CreateCategoryResponse {
  success: boolean;
  message: string;
  data: {
    id : string;
    message: string;
  };
  errors: unknown;
}

export interface CategoryResponse {
  success: boolean;
  message: string;
  data: {
    categories: Category[];
  };
  errors: unknown;
}


export interface InventoryItem {
  id: string;
  name: string;
  unit: string;
  pricePerUnit: number;
  totalQuantity: number;
  inventoryCategoryId: string;
  categoryName: string;
  createdAt: string;
  updatedAt: string;

}

export interface CreateInventoryItemRequest {
  name: string;
  unitId: string;
  pricePerUnit: number;
  totalQuantity: number;
  inventoryCategoryId: string;
}

export interface CreateInventoryItemResponse {
  success: boolean;
  message: string;
  data: {
    id : string;
    message: string;
  };
  errors: unknown;
}

export interface InventoryItemsResponse {
  success: boolean;
  message: string;
  data: {
    items: InventoryItem[];
  };
  errors: unknown;
}

export interface InventoryItemResponse{
  success: boolean;
  message: string;
  data: InventoryItem;
  errors: unknown;
}

export interface ItemUnit{
    id : string;
    name : string;
    isDefault : boolean;
}

export interface CreateItemUnitRequest{
    name : string;
    isDefault : true ;  // left true in datasets in swagger docs
}

export interface ItemUnitResponse {
  success: boolean;
  message: string;
  data: {
    units: ItemUnit[];
  };
  errors: unknown;
}


// GET

export const getInventoryItems = async (): Promise<InventoryItemsResponse> => {
  const response = await api.get<InventoryItemsResponse>(
    "/api/admin/v1/inventory/items",
  );

  return response.data;
};

// GET
export const getInventoryItemById = async (
  id: string
): Promise<InventoryItemResponse> => {
  const response = await api.get<InventoryItemResponse>(
    `/api/admin/v1/inventory/items/${id}`,
  );

  return response.data;
}

// GET
export const getCategories = async (): Promise<CategoryResponse> => {
  const response = await api.get<CategoryResponse>(
    "/api/admin/v1/inventory/categories",
  );

  return response.data;
};

// GET
export const getCategoryById = async (
  id: string
): Promise<CategoryResponse> => {
  const response = await api.get<CategoryResponse>(
    `/api/admin/v1/inventory/categories/${id}`,
  );

  return response.data;
}   

//GET
export const getItemUnits = async (): Promise<ItemUnitResponse> => {
  const response = await api.get<ItemUnitResponse>(
    "/api/admin/v1/inventory/items/units",
  );

  return response.data;
};

//GET
export const getItemUnitById = async (
  id: string
): Promise<ItemUnitResponse> => {
  const response = await api.get<ItemUnitResponse>(
    `/api/admin/v1/inventory/units/${id}`,
  );

  return response.data;
}

// POST
export const createInventoryItem = async (
  data: CreateInventoryItemRequest
): Promise<CreateInventoryItemResponse> => {
  const response = await api.post<CreateInventoryItemResponse>(
    "/api/admin/v1/inventory/items",
    data
  );
  return response.data;
};

// POST
export const createCategory = async (
  data: CreateCategoryRequest
): Promise<CreateCategoryResponse> => {
  const response = await api.post<CreateCategoryResponse>(
    "/api/admin/v1/inventory/categories",
    data
  );

  return response.data;
}

// POST
export const createItemUnit = async (
  data: CreateItemUnitRequest
): Promise<ItemUnitResponse> => {
  const response = await api.post<ItemUnitResponse>(
    "/api/admin/v1/inventory/units",
    data
  );

  return response.data;
}
