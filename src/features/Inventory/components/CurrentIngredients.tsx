import React, { useState } from 'react';
import { type ColumnDef } from '@tanstack/react-table';
import { DataTable } from '@/components/ui/Datatable'; // Path to your DataTable component
import { Badge } from '@/components/ui/badge';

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

const INITIAL_DATA: IngredientQuantityRow[] = [
  {
    id: '1',
    name: 'Tomatoes',
    unit: 'kg',
    pricePerUnit: 2.5,
    totalQuantity: 50,
  },
  {
    id: '2',
    name: 'Onions',
    unit: 'kg',
    pricePerUnit: 1.8,
    totalQuantity: 30,
  },

];

export default function IngredientQuantityTable({ inventoryItems }: { inventoryItems: IngredientQuantityRow[] } ) {
  const [data] = useState<IngredientQuantityRow[]>(inventoryItems.length === 0 ? INITIAL_DATA : inventoryItems);

  // Define Columns
  const columns: ColumnDef<IngredientQuantityRow>[] = [
    {
      accessorKey: 'name',
      header: 'Ingredient',
      cell: ({ row }) => (
        <span className="font-semibold text-slate-900 dark:text-slate-100">
          {row.original.name}
        </span>
      ),
    },
    {
      accessorKey: 'totalQuantity',
      header: 'Current Quantity',
      cell: ({ row }) => (
        <div className="font-mono text-sm font-semibold text-slate-800 dark:text-slate-200">
          {row.original.totalQuantity}{' '}
          <span className="text-xs font-normal text-slate-500">
            {row.original.unit}
          </span>
        </div>
      ),
    },
    {
      accessorKey: 'pricePerUnit',
      header: 'Price per Unit',
      cell: ({ row }) => (
        <div className="font-mono text-sm font-semibold text-slate-800 dark:text-slate-200">
          ${row.original.pricePerUnit.toFixed(2)}
        </div>
      ),
    },
    {
      accessorKey: 'unit',
      header: 'Unit',
      cell: ({ row }) => (
        <span className="text-sm text-slate-600 dark:text-slate-400">
          {row.original.unit}
        </span>
      ),
    },
    {
      accessorKey: '  ',
      header: 'Category',
      cell: ({ row }) => (
        <Badge variant="outline" className="text-slate-600 dark:text-slate-400">
          {row.original.categoryName }
        </Badge>
      ),
    },
    {
      accessorKey: 'lastUpdated',
      header: 'Last Updated',
      cell: ({ row }) => (
        <span className="text-xs text-slate-500">
          {row.original.updatedAt ? new Date(row.original.updatedAt).toLocaleDateString() : 'N/A'}
        </span>
      ),
    },
  ];

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-4">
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

        {/* View More Link */}
        <button
          type="button"
          onClick={() => {}}
          className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 hover:underline cursor-pointer"
        >
          View more &rarr;
        </button>
      </div>

      {/* DataTable Configured for Max 5 Rows */}
      <DataTable
        columns={columns}
        data={data}
        enableFiltering={true}
        enablePagination={true}
        pageSize={5}
      />
    </div>
  );
}