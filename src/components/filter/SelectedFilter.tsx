import type { ProductCategoryType } from "../../data/product"


interface SelectedFilterProps {
  selectedCategory: ProductCategoryType,
  onSelectedCategory: (category: ProductCategoryType) => void;
}

const categories : ProductCategoryType[] = ["All","Accessories","Bottoms","Outerwear","Tops"]

export function SelectedFilter({selectedCategory,onSelectedCategory} : SelectedFilterProps) {
  return (
    <div className="py-4">
      <select id="category"
        value={selectedCategory}
        onChange={(e) => onSelectedCategory(e.target.value as ProductCategoryType)}
        className="ps-2 text-lg w-sm h-8 border rounded-sm border-gray-500">
        {
          categories.map((c,i) => (
            <option key={i} value={c}>
              {c}
            </option>
          ))
        }
      </select>
    </div>
  )
}
