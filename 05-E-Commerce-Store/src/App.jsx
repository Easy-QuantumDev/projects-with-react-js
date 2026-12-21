
import { getProducts } from '../services/productApi'
import { getProductCategories } from "../services/productApi"

import ProductCard from '../Components/ProductCard'
import { useEffect, useState } from 'react'
import FilterBar from '../Components/FilterBar'
import './App.css'
import SearchBar from '../Components/SearchBar'
function App() {
  const [products, setProducts] = useState([])
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(true)
  const [search,setSearch] = useState("")
  const [categories,setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState("all")
  useEffect(() => {

    async function fetchProducts() {
      try {
        const data = await getProducts()
        setProducts(data)
      }
      catch (error) {
        setError(error.message)
      }
      finally {
        setLoading(false)
      }
    }

    fetchProducts()

  }, [])
useEffect(()=>{
async function fetchCategories(){
  try{
    const data = await getProductCategories()
    setCategories(data)

  }
  catch(err){
    setError(err.message)

  }

}
fetchCategories()

},[])

const filterProducts = products.filter((product) => {

  const matchSearch = product.title
    .toLowerCase()
    .includes(search.toLowerCase())

  const matchCategory =
    selectedCategory === "all" ||
    product.category === selectedCategory

  return matchSearch && matchCategory

})

return (
  <main className="app-container">

    <header className="store-header">
      <SearchBar search={search} setSearch={setSearch}/>
      <FilterBar categories={categories} selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory}/>
      <h1>My Store</h1>
      <p>Discover our latest products</p>
    </header>

    {loading ? (
      <p className="loading">Loading products...</p>
    ) : error ? (
      <p className="error-message">{error}</p>
    ) : filterProducts.length === 0 ? (
     <p className="empty-message">
  No matching products found.
</p>
    ) : (

      <section className="products-grid">
        {filterProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </section>
    )}

  </main>
)
}

export default App
