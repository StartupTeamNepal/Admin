import React, { useEffect, useState } from 'react';
import CriticalIngredientsTable from '../components/CriticalItems';
import IngredientQuantityTable from '../components/CurrentIngredients';
import { AlertTriangle, Boxes } from 'lucide-react';
import { type ColumnDef } from '@tanstack/react-table';
import { DataTable } from '@/components/ui/Datatable'; 
import { toast } from "sonner";
import AddItemButton from '../components/AddItemsButton';
import AddItemForm, { type InventoryItemFormData } from '../components/AddItemForm';
import AddCategoryForm, { type CategoryFormData } from '../components/AddCategoryForm';
import {
  getInventoryItems,
  getInventoryItemById,
  getCategories,
  getItemUnits,
  createInventoryItem,
  createCategory,
  createItemUnit,
  type ItemUnit,
  type InventoryItem,
  type Category,
} from '../api/links';


// interface InventoryItemData { ---> Imported above if necessary dai will use it.
//   id : string;
//   name : string;
//   unit : string;
//   pricePerUnit : number;
//   totalQuantity : number;
//   inventoryCategoryId: string;
//   categoryName: string;
//   createdAt: string;
//   updatedAt: string;
// }

// category interface 
// interface InventoryCategory {
//   id : string;
//   name : string;
//   description : string;
//   isActive : boolean;
//   createdAt : string;
//   updatedAt : string;

// }

// 

export default function InventoryDashboard() {

  const [selectedInventoryItemId, setSelectedInventoryItemId] = React.useState<string | null>(null);  
  const [inventoryItems, setInventoryItems] = React.useState<InventoryItem[]>([]);
  const [categories, setCategories] = React.useState<Category[]>([]);
  const [itemUnits, setItemUnits] = React.useState<ItemUnit[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isCategoryFormOpen, setIsCategoryFormOpen] = useState(false);

  const TABS = ["Ingredients", "Categories", "Units"];
  const [activeTab, setActiveTab] = useState(TABS[0]);

  // Define Columns for category and unit

  const categoryColumns : ColumnDef<Category>[] = [
    {
      accessorKey: 'name',
      header: 'Category Name',
    },
    {
      accessorKey: 'description',
      header: 'Description',
    },
  ];

  const unitColumns : ColumnDef<ItemUnit>[] = [
    {
      accessorKey: 'name',
      header: 'Unit Name',
    },
    {
      accessorKey: 'isDefault',
      header: 'Is Default',
      cell: ({ row }) => (
        <span className="text-sm text-slate-500 dark:text-slate-400">
          {row.original.isDefault ? "Yes" : "No"}
        </span>
      ),
    },
    {
      accessorKey : 'unitId',
      header : 'Unit ID',
      cell : ({ row }) => (
        <span className="text-sm text-slate-500 dark:text-slate-400">
          {row.original.id}
        </span>
      )
    }
  ];

  // Get inventory items, categories, and item units 
  useEffect(()=>{
    const fetchInventoryItems = async ()=>{
      try {
        setIsLoading(true);
        const response = await getInventoryItems();

        if(response.success)
        {
          const formattedItems : InventoryItem[] = 
          response.data.items.map((item)=>({
            id : item.id,
            name : item.name,
            unit : item.unit,
            pricePerUnit : item.pricePerUnit,
            inventoryCategoryId : item.inventoryCategoryId,
            categoryName : item.categoryName,
            createdAt : item.createdAt,
            updatedAt : item.updatedAt,
            totalQuantity : item.totalQuantity

          }));
          setInventoryItems(formattedItems);

          console.log("Data", formattedItems);
        } else{
          toast.error(
            response.message || "Failed to load inventory items"
          );
        }
      } catch(error : any){
        console.log("Get inventory items error : ", error);

        toast.error(
          error?.response?.data?.message || 
          "Failed to load tables, please try again."
        );
      } finally {
        setIsLoading(false);
      }

    };

    const fetchItemUnits = async ()=>{
      try {
        setIsLoading(true);
        const response = await getItemUnits();
        

        if(response.success)
        {
          console.log("Item Units Response:", response);
          const formattedUnits : ItemUnit[] = 
          response.data.units.map((unit)=>({
            id : unit.id,
            name : unit.name,
            isDefault : unit.isDefault
          }));

          setItemUnits(formattedUnits);
        } else{
          toast.error(
            response.message || "Failed to load item units"
          );
        }
      } catch(error : any){
        console.log("Get item units error : ", error);

        toast.error(
          error?.response?.data?.message || 
          "Failed to load item units, please try again."
        );
      } finally {
        setIsLoading(false);
      }

    };

    const fetchCategories = async ()=>{
      try {
        setIsLoading(true);
        const response = await getCategories();

        if(response.success)
        {
          const formattedCategories : Category[] = 
          response.data.categories.map((category)=>({
            id : category.id,
            name : category.name,
            description : category.description,
            isActive : category.isActive,
            createdAt : category.createdAt,
            updatedAt : category.updatedAt
          }));

          setCategories(formattedCategories);
        } else{
          toast.error(
            response.message || "Failed to load categories"
          );
        }
      } catch(error : any){
        console.log("Get categories error : ", error);

        toast.error(
          error?.response?.data?.message || 
          "Failed to load categories, please try again."
        );
      } finally {
        setIsLoading(false);
      }

    };

    
    fetchInventoryItems();
    fetchCategories();
    fetchItemUnits();     

  },[]);

  // Add Items
  const handleAddItem = async (data : InventoryItemFormData) => {
    console.log("Add Item Form Submitted", data);
    
    try {
      const response = await createInventoryItem({
        name : data.name,
        unit : data.unitId,
        pricePerUnit : data.pricePerUnit,
        totalQuantity : data.totalQuantity,
        inventoryCategoryId : data.inventoryCategoryId || "",
        
      });

      console.log("Create Inventory Item Response:", response);

      if(!response.success){
        toast.error(
          response.message || "Failed to create inventory item"
        );
        return;
      }
      
      toast.success(
        response.data.message || "Inventory item created successfully"
      );

       try {
         const newItemResponse = await getInventoryItemById(response.data.id);

          if(!newItemResponse.success) {
            toast.error(
              newItemResponse.message || "Failed to fetch newly created inventory item"
            );
            return;
          }

          const newItem : InventoryItem = {
            id : newItemResponse.data.id,
            name : newItemResponse.data.name,
            unit : newItemResponse.data.unit,
            pricePerUnit : newItemResponse.data.pricePerUnit,
            totalQuantity : newItemResponse.data.totalQuantity,
            inventoryCategoryId : newItemResponse.data.inventoryCategoryId,
            categoryName : newItemResponse.data.categoryName,
            createdAt : newItemResponse.data.createdAt,
            updatedAt : newItemResponse.data.updatedAt
          };
          
          setInventoryItems((prevItems) => [...prevItems, newItem]);
          setIsFormOpen(false);

           

       } catch (error: any) {
         console.log("Get newly created inventory item error : ", error);

         toast.error(
           error?.response?.data?.message ||
             "Failed to fetch newly created inventory item, please try again.",
         );
       }
    
    } catch(error : any){
      console.log("Create inventory item error : ", error);

      toast.error(
        error?.response?.data?.message || 
        "Failed to create inventory item, please try again."
      );
    }
  };

  // Add Category 
  const handleAddCategory = async (data : CategoryFormData) => {
    console.log("Add Category Form Submitted", data);

    try{
      const response = await createCategory({
        name : data.name,
        description : data.description
      });

      console.log("Create Category Response:", response);

      if(!response.success){
        toast.error(
          response.message || "Failed to create category"
        );
        return;
      }

      toast.success(
        response.data.message || "Category created successfully"
      );
      setIsCategoryFormOpen(false);
    }
    catch(error : any){
      console.log("Create category error : ", error);

      toast.error(
        error?.response?.data?.message || 
        "Failed to create category, please try again."
      );
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6 md:p-10">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            {/* Page Header */}
            <div className="min-w-0">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
                Kitchen Inventory Management
              </h1>

              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
                Monitor current ingredient levels and critical stock thresholds
                in real-time.
              </p>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full md:w-auto">
              {/* Critical Items */}
              {/* <div className="flex items-center gap-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-3 rounded-xl shadow-sm min-w-0">
                <AlertTriangle className="w-8 h-8 shrink-0 text-amber-500 p-1.5 bg-amber-50 dark:bg-amber-950/50 rounded-lg" />

                <div className="min-w-0">
                  <div className="text-xs text-slate-500 font-medium">
                    Critical Items
                  </div>

                  <div className="text-lg font-bold text-slate-900 dark:text-slate-100 whitespace-nowrap">
                    4 Low Stock
                  </div>
                </div>
              </div> */}

              {/* Total Tracked */}
              {/* <div className="flex items-center gap-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-3 rounded-xl shadow-sm min-w-0">
                <Boxes className="w-8 h-8 shrink-0 text-blue-500 p-1.5 bg-blue-50 dark:bg-blue-950/50 rounded-lg" />

                <div className="min-w-0">
                  <div className="text-xs text-slate-500 font-medium">
                    Total Tracked
                  </div>

                  <div className="text-lg font-bold text-slate-900 dark:text-slate-100 whitespace-nowrap">
                    7 Ingredients
                  </div>
                </div>
              </div> */}

              <AddItemButton
                onAdd={() => {
                  setIsFormOpen(true);
                }}
              />
            </div>
          </div>
        </div>

        {/* Dashboard Grid Container */}
        <div className="grid grid-cols-1 gap-8">
          {/* Top Section: Critical Ingredients Needing Attention */}
          {/* Function not implemented yet. */}
          {/* <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <CriticalIngredientsTable />
          </section> */}

          {/* A function to open selected tab */}
          <div className="flex space-x-4">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100 border-b-2 border-transparent hover:border-slate-300 dark:hover:border-slate-600"
              >
                {tab}
              </button>
            ))}
          </div>
          {activeTab === "Ingredients" && (
            <div className="">
              <IngredientQuantityTable inventoryItems={inventoryItems} />
            </div>
          )}
          {activeTab === "Categories" && (
            <div className="p-6 w-4xl mx-auto space-y-4">
              {/* Header with Title and "View more" Link */}
              <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                    Inventory Stock Levels
                  </h2>
                  <p className="text-sm text-slate-500">
                    Current stock quantities across all ingredient categories.
                  </p>
                </div>

                {/* Add Category Link */}
                <button
                  onClick={() => setIsCategoryFormOpen(true)}
                  className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
                >
                  Add Category
                </button>
              </div>
              <DataTable
                columns={categoryColumns}
                data={categories}
                enableFiltering={false}
                enablePagination={categories.length > 10}
              />
            </div>
          )}
          {activeTab === "Units" && (
            <div className="p-6 w-4xl mx-auto space-y-4">
              {/* Header with Title and "View more" Link */}
              <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                    Inventory Stock Levels
                  </h2>
                  <p className="text-sm text-slate-500">
                    Current stock quantities across all ingredient categories.
                  </p>
                </div>

                {/* Add Unit Link */}
                <button
                  onClick={() => setIsFormOpen(true)}
                  className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
                >
                  Add Unit
                </button>
              </div>
              <DataTable
                columns={unitColumns}
                data={itemUnits}
                enableFiltering={true}
                enablePagination={true}
                pageSize={5}
              />
            </div>
          )}
        </div>

        {isFormOpen && (
          <AddItemForm
            onSubmit={handleAddItem}
            onCancel={() => setIsFormOpen(false)}
            categoriesData={categories}
            unitsData={itemUnits}
          />
        )}
        {isCategoryFormOpen && (
          <AddCategoryForm
          onSubmit={handleAddCategory}
          onCancel={() => setIsCategoryFormOpen(false)}
          />
        )}
      </div>
    </div>
  );
}