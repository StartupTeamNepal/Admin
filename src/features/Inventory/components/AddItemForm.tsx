import React, { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {type Category, type ItemUnit} from "../api/links";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export interface InventoryItemFormData {
  name: string;
  pricePerUnit: number;
  totalQuantity: number;
  inventoryCategoryId?: string;
  unitId: string;
}

interface InventoryItemFormProps {
  onSubmit: (data: InventoryItemFormData) => void;
  onCancel: () => void;
  initialData?: InventoryItemFormData;
  isEditing?: boolean;
  categoriesData?: Category[];
  unitsData?: ItemUnit[];
}

export default function AddItemForm({
  onSubmit,
  onCancel,
  initialData,
  categoriesData,
  unitsData,
  isEditing = false,
}: InventoryItemFormProps) {
  const [category, setCategory] = useState("");
  const [name, setName] = useState("");
  const [unit, setUnit] = useState("");
  const [unitId, setUnitId] = useState("");
  const [pricePerUnit, setPricePerUnit] = useState("");
  const [totalQuantity, setTotalQuantity] = useState("");
  const [categories, setCategories] = useState<Category[]>(categoriesData || []);
  const [units, setUnits] = useState<ItemUnit[]>(unitsData || []);


  useEffect(() => {
    if (initialData) {
      setCategory(initialData.inventoryCategoryId || "");
      setName(initialData.name);
      setUnitId(initialData.unitId);
      setPricePerUnit(String(initialData.pricePerUnit));
      setTotalQuantity(String(initialData.totalQuantity));
    } else {
      setName("");
      setUnit("");
      setPricePerUnit("");
      setTotalQuantity("");
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    onSubmit({
      name,
      unitId,
      pricePerUnit: Number(pricePerUnit),
      totalQuantity: Number(totalQuantity),
      inventoryCategoryId: category,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onCancel}
    >
      <div
        className="bg-white dark:bg-slate-900 rounded-lg shadow-lg p-6 w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-semibold mb-4">
          {isEditing ? "Edit Item" : "Add New Item"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Item Name</label>
            <Input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <Select value={category} onValueChange={setCategory} required>
              <SelectTrigger>
                <SelectValue placeholder="Select a category"  />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {/* Add Unit Dropdown from api value */}
          <div>
            <label className="block text-sm font-medium mb-1">Unit</label>
            <Select value={unitId} onValueChange={setUnitId} required>
              <SelectTrigger>
                <SelectValue placeholder="Select a unit"  />
              </SelectTrigger>
              <SelectContent>
                {units.map((unit) => (
                  <SelectItem key={unit.id} value={unit.id}>
                     {unit.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">
              Price Per Unit
            </label>
            <Input
              type="number"
              value={pricePerUnit}
              onChange={(e) => setPricePerUnit(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">
              Total Quantity
            </label>
            <Input
              type="number"
              value={totalQuantity}
              onChange={(e) => setTotalQuantity(e.target.value)}
              required
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
            <Button type="submit">{isEditing ? "Update" : "Add Item"}</Button>
          </div>
        </form>
      </div>
    </div>
  );
}