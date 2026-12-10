import { ProductCard } from "../../components/ProductCard"
import { Container } from "../../components/Container"
import { PRODUCTS } from "../../data/product"


export function HomeProduct() {
  const products  = PRODUCTS

  return (
    <>
      <Container>
        <section>
          <div className="py-4">
            <select id="category" className="ps-2 text-lg w-md h-8 border rounded-sm border-gray-500">
              <option disabled selected>Select Category</option>
              <option>Tops</option>
              <option>Outerwear</option>
              <option>Accessories</option>
              <option>Bottoms</option>
            </select>
          </div>
          <div className="grid gap-2 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {
            products.map((product) => (
              <ProductCard product={product}/>
            ))
          }
          </div>
        </section>
      </Container>
    </>
  )
}
