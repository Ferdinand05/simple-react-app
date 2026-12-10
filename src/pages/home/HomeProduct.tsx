import { ProductCard } from "../../components/ProductCard"
import { Container } from "../../components/Container"
import { PRODUCTS, type ProductCategoryType } from "../../data/product"
import { SelectedFilter } from "../../components/filter/SelectedFilter"
import { useMemo, useState } from "react"
import { SearchInput } from "../../components/filter/SearchInput"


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
          <div className="grid gap-2 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {
              (filteredProducts.length !== 0)
                ?
                filteredProducts.map((product) => (
                  <ProductCard product={product} key={product.id}/>
                ))
                :
                <div>
                  <h1 className="text-center mt-10 text-xl text-gray-600 font-semibold">Data tidak ditemukan...</h1>
                </div>
            }
          </div>
        </section>
      </Container>
    </>
  )
}
