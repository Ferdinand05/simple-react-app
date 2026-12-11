import { ProductCard } from "../../components/ProductCard"
import { Container } from "../../components/Container"
import { PRODUCTS, type ProductCategoryType } from "../../data/product"
import { SelectedFilter } from "../../components/filter/SelectedFilter"
import { useMemo, useState } from "react"
import { SearchInput } from "../../components/filter/SearchInput"
import { useCart } from "../../hooks/UseCart"


export function HomeProduct() {

  const [selectedCategory,setSelectedCategory] = useState<ProductCategoryType>("All")
  const [keyword,setKeyword] = useState<string>("")

  const filteredProducts = useMemo(() => {
    console.log(`Menjalankan filter product. filter : ${selectedCategory}`)
    const cleanKeyword= keyword.toLowerCase().trim()

    if (selectedCategory == "All" && cleanKeyword == "") {
      return PRODUCTS
    }

    return PRODUCTS.filter((product) => {
          const matchCategory =
            selectedCategory === "All" || product.category === selectedCategory;
          console.log("Category match: ", selectedCategory + ":" + matchCategory)

          const matchKeyword = product.name
            .toLowerCase()
            .includes(cleanKeyword);
          console.log("Keyword match: ", keyword +":" + matchKeyword)
          // Produk tampil hanya jika lolos KEDUA syarat
          return matchCategory && matchKeyword;
        });
  },[selectedCategory, keyword])

  const {addToCart} = useCart()

  return (
    <>
      <Container>
        <section>
          <div className="flex items-center gap-x-5 justify-between">
            <SearchInput keyword={keyword} setKeyword={setKeyword} />
            <SelectedFilter
              selectedCategory={selectedCategory}
              onSelectedCategory={setSelectedCategory}
            />
          </div>
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      product={product}
                      key={product.id}
                      onAddToCart={addToCart}
                    />
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center">
                  <h1 className="text-lg text-gray-600">Data tidak ditemukan...</h1>
                </div>
              )}
        </section>
      </Container>
    </>
  )
}
