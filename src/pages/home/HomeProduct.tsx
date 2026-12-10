import { ProductCard } from "../../components/ProductCard"
import { Container } from "../../components/Container"
import { PRODUCTS, type ProductCategoryType } from "../../data/product"
import { SelectedFilter } from "../../components/SelectedFilter"
import { useMemo, useState } from "react"


export function HomeProduct() {
  const products  = PRODUCTS

  const [selectedCategory,setSelectedCategory] = useState<ProductCategoryType>("All")

  const filteredProducts = useMemo(() => {
    console.log(`Menjalankan filter product. category : ${selectedCategory} `)

    if (selectedCategory == "All") {
      return products
    }

    return products.filter((val) => val.category == selectedCategory)

  },[selectedCategory])

  return (
    <>
      <Container>
        <section>
          <SelectedFilter
            selectedCategory={selectedCategory}
            onSelectedCategory={setSelectedCategory} />
          <div className="grid gap-2 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {
            filteredProducts.map((product) => (
              <ProductCard product={product} key={product.id}/>
            ))
          }
          </div>
        </section>
      </Container>
    </>
  )
}
