import { useCallback, useEffect, useState } from "react";
import { type ColumnDef } from "@tanstack/react-table";
import { Package, Plus, Ruler, Tags } from "lucide-react";
import { toast } from "sonner";

import { DataTable } from "@/components/ui/Datatable";
import IngredientQuantityTable from "../components/CurrentIngredients";
import AddItemButton from "../components/AddItemsButton";
import AddItemForm, { type InventoryItemFormData } from "../components/AddItemForm";
import AddCategoryForm, { type CategoryFormData } from "../components/AddCategoryForm";
import {
  getInventoryItems,
  getInventoryItemById,
  getCategories,
  getItemUnits,
  createInventoryItem,
  createCategory,
  type ItemUnit,
  type InventoryItem,
  type Category,
} from "../api/links";

type TabId = "ingredients" | "categories" | "units";

const errorMessage = (error: any, fallback: string) =>
  error?.response?.data?.message || fallback;

const categoryColumns: ColumnDef<Category>[] = [
  { accessorKey: "name", header: "Category name" },
  {
    accessorKey: "description",
    header: "Description",
    cell: ({ row }) => (
      <span className="text-slate-500 dark:text-slate-400">
        {row.original.description || "—"}
      </span>
    ),
  },
];

const unitColumns: ColumnDef<ItemUnit>[] = [
  { accessorKey: "name", header: "Unit name" },
  {
    accessorKey: "isDefault",
    header: "Default",
    cell: ({ row }) =>
      row.original.isDefault ? (
        <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400">
          Default
        </span>
      ) : (
        <span className="text-slate-400">—</span>
      ),
  },
  {
    accessorKey: "id",
    header: "Unit ID",
    cell: ({ row }) => (
      <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
        {row.original.id}
      </span>
    ),
  },
];

function StatCard({
  icon: Icon,
  label,
  value,
  tone,
}: {
  icon: React.ElementType;
  label: string;
  value: number;
  tone: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
      <div className={`rounded-lg p-2 ${tone}`}>
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <div className="text-xs font-medium text-slate-500 dark:text-slate-400">{label}</div>
        <div className="text-lg font-bold text-slate-900 dark:text-slate-100">{value}</div>
      </div>
    </div>
  );
}

function SectionHeader({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{title}</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">{description}</p>
      </div>
      {action}
    </div>
  );
}

function TableSkeleton() {
  return (
    <div className="animate-pulse space-y-3">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="h-12 rounded-lg bg-slate-200 dark:bg-slate-800" />
      ))}
    </div>
  );
}

export default function InventoryDashboard() {
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [itemUnits, setItemUnits] = useState<ItemUnit[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isCategoryFormOpen, setIsCategoryFormOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>("ingredients");

  const fetchInventoryItems = useCallback(async () => {
    try {
      const response = await getInventoryItems();
      if (response.success) setInventoryItems(response.data.items);
      else toast.error(response.message || "Failed to load inventory items");
    } catch (error: any) {
      console.error("Get inventory items error:", error);
      toast.error(errorMessage(error, "Failed to load inventory items, please try again."));
    }
  }, []);

  const fetchCategories = useCallback(async () => {
    try {
      const response = await getCategories();
      if (response.success) setCategories(response.data.categories);
      else toast.error(response.message || "Failed to load categories");
    } catch (error: any) {
      console.error("Get categories error:", error);
      toast.error(errorMessage(error, "Failed to load categories, please try again."));
    }
  }, []);

  const fetchItemUnits = useCallback(async () => {
    try {
      const response = await getItemUnits();
      if (response.success) setItemUnits(response.data.units);
      else toast.error(response.message || "Failed to load item units");
    } catch (error: any) {
      console.error("Get item units error:", error);
      toast.error(errorMessage(error, "Failed to load item units, please try again."));
    }
  }, []);

  useEffect(() => {
    setIsLoading(true);
    Promise.all([fetchInventoryItems(), fetchCategories(), fetchItemUnits()]).finally(() =>
      setIsLoading(false),
    );
  }, [fetchInventoryItems, fetchCategories, fetchItemUnits]);

  const handleAddItem = async (data: InventoryItemFormData) => {
    try {
      const response = await createInventoryItem({
        name: data.name,
        unitId: data.unitId,
        pricePerUnit: data.pricePerUnit,
        totalQuantity: data.totalQuantity,
        inventoryCategoryId: data.inventoryCategoryId || "",
      });

      if (!response.success) {
        toast.error(response.message || "Failed to create inventory item");
        return;
      }

      toast.success(response.data.message || "Inventory item created successfully");

      const newItemResponse = await getInventoryItemById(response.data.id);
      if (!newItemResponse.success) {
        toast.error(newItemResponse.message || "Failed to fetch newly created inventory item");
        return;
      }

      setInventoryItems((prev) => [...prev, newItemResponse.data]);
      setIsFormOpen(false);
    } catch (error: any) {
      console.error("Create inventory item error:", error);
      toast.error(errorMessage(error, "Failed to create inventory item, please try again."));
    }
  };

  const handleAddCategory = async (data: CategoryFormData) => {
    try {
      const response = await createCategory({
        name: data.name,
        description: data.description,
      });

      if (!response.success) {
        toast.error(response.message || "Failed to create category");
        return;
      }

      toast.success(response.data.message || "Category created successfully");
      setIsCategoryFormOpen(false);
      fetchCategories(); // refresh so the new category shows up in the table
    } catch (error: any) {
      console.error("Create category error:", error);
      toast.error(errorMessage(error, "Failed to create category, please try again."));
    }
  };

  const tabs: { id: TabId; label: string; icon: React.ElementType; count: number }[] = [
    { id: "ingredients", label: "Ingredients", icon: Package, count: inventoryItems.length },
    { id: "categories", label: "Categories", icon: Tags, count: categories.length },
    { id: "units", label: "Units", icon: Ruler, count: itemUnits.length },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 md:p-10 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Page header */}
        <header className="flex flex-col gap-6 border-b border-slate-200 pb-6 md:flex-row md:items-center md:justify-between dark:border-slate-800">
          <div className="min-w-0">
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
              Kitchen inventory
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-slate-500 dark:text-slate-400">
              Manage your ingredients, categories and units in one place.
            </p>
          </div>
          <AddItemButton onAdd={() => setIsFormOpen(true)} />
        </header>

        {/* Stats */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <StatCard
            icon={Package}
            label="Ingredients"
            value={inventoryItems.length}
            tone="bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400"
          />
          <StatCard
            icon={Tags}
            label="Categories"
            value={categories.length}
            tone="bg-violet-50 text-violet-600 dark:bg-violet-950/50 dark:text-violet-400"
          />
          <StatCard
            icon={Ruler}
            label="Units"
            value={itemUnits.length}
            tone="bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400"
          />
        </div>

        {/* Tabs */}
          <nav
            className="flex gap-1 overflow-x-auto overflow-y-hidden border-b border-slate-200 dark:border-slate-800"
            role="tablist"
          >
          {tabs.map(({ id, label, icon: Icon, count }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(id)}
                className={`-mb-px flex items-center gap-2 whitespace-nowrap border-b-2 px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  active
                    ? "border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400"
                    : "border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-900 dark:text-slate-400 dark:hover:border-slate-600 dark:hover:text-slate-100"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
                <span
                  className={`rounded-full px-2 py-0.5 text-xs ${
                    active
                      ? "bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400"
                      : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Tab content */}
        <main className="space-y-4">
          {isLoading ? (
            <TableSkeleton />
          ) : (
            <>
              {activeTab === "ingredients" && (
                <IngredientQuantityTable inventoryItems={inventoryItems} />
              )}

              {activeTab === "categories" && (
                <>
                  <SectionHeader
                    title="Categories"
                    description="Group your ingredients so they're easier to find."
                    action={
                      <button
                        onClick={() => setIsCategoryFormOpen(true)}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                      >
                        <Plus className="h-4 w-4" />
                        Add category
                      </button>
                    }
                  />
                  <DataTable
                    columns={categoryColumns}
                    data={categories}
                    enableFiltering={false}
                    enablePagination={categories.length > 10}
                  />
                </>
              )}

              {activeTab === "units" && (
                <>
                  <SectionHeader
                    title="Units"
                    description="Units of measurement available when adding ingredients."
                  />
                  <DataTable
                    columns={unitColumns}
                    data={itemUnits}
                    enableFiltering={true}
                    enablePagination={true}
                    pageSize={5}
                  />
                </>
              )}
            </>
          )}
        </main>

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