import { type ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/ui/Datatable";
import { Badge } from "@/components/ui/badge";

export interface IngredientQuantityRow {
  id: string;
  name: string;
  unit: string;
  pricePerUnit: number;
  totalQuantity: number;
  categoryName?: string;
  inventoryCategoryId?: string;
  createdAt?: string;
  updatedAt?: string;
}

// Defined outside the component so the columns aren't recreated on every render.
const columns: ColumnDef<IngredientQuantityRow>[] = [
  {
    accessorKey: "name",
    header: "Ingredient",
    cell: ({ row }) => (
      <span className="font-semibold text-slate-900 dark:text-slate-100">
        {row.original.name}
      </span>
    ),
  },
  {
    accessorKey: "totalQuantity",
    header: "Current quantity",
    cell: ({ row }) => (
      <span className="font-mono text-sm font-semibold text-slate-800 dark:text-slate-200">
        {row.original.totalQuantity}{" "}
        <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
          {row.original.unit}
        </span>
      </span>
    ),
  },
  {
    accessorKey: "pricePerUnit",
    header: "Price per unit",
    cell: ({ row }) => (
      <span className="font-mono text-sm text-slate-800 dark:text-slate-200">
        ${Number(row.original.pricePerUnit).toFixed(2)}
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {" "}
          / {row.original.unit}
        </span>
      </span>
    ),
  },
  {
    accessorKey: "categoryName",
    header: "Category",
    cell: ({ row }) =>
      row.original.categoryName ? (
        <Badge variant="outline" className="text-slate-600 dark:text-slate-400">
          {row.original.categoryName}
        </Badge>
      ) : (
        <span className="text-slate-400">—</span>
      ),
  },
  {
    accessorKey: "updatedAt",
    header: "Last updated",
    cell: ({ row }) => (
      <span className="text-sm text-slate-500 dark:text-slate-400">
        {row.original.updatedAt
          ? new Date(row.original.updatedAt).toLocaleDateString()
          : "—"}
      </span>
    ),
  },
];

export default function IngredientQuantityTable({
  inventoryItems,
}: {
  inventoryItems: IngredientQuantityRow[];
}) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          Ingredients
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Current stock and price for every ingredient.
        </p>
      </div>

      <DataTable
        columns={columns}
        data={inventoryItems}
        enableFiltering={true}
        enablePagination={true}
        pageSize={10}
      />
    </div>
  );
}