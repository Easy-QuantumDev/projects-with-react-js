import { getProducts, getProductCategories } from "../services/productApi"
import { useEffect, useState } from "react"
import { Route, Routes } from "react-router"

import ProductCard from "../Components/ProductCard"
import FilterBar from "../Components/FilterBar"
import SearchBar from "../Components/SearchBar"
import ProductDetails from "../pages/ProductDetails"
import "./App.css"

function App() {
  const [products, setProducts] = useState([])
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(true)

  // Filter states
  const [search, setSearch] = useState("")
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [sortOrder, setSortOrder] = useState("default")

  // Fetch products from API
  useEffect(() => {
    async function fetchProducts() {
      try {
        const data = await getProducts()
        setProducts(data)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  // Fetch categories from API
  useEffect(() => {
    async function fetchCategories() {
      try {
        const data = await getProductCategories()
        setCategories(data)
      } catch (err) {
        setError(err.message)
      }
    }

    fetchCategories()
  }, [])

  // Filter and search
  const filterProducts = products.filter((product) => {
    const matchSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchCategory =
      selectedCategory === "all" ||
      product.category === selectedCategory

    return matchSearch && matchCategory
  })

  // Sort products
  const sortedProducts = [...filterProducts].sort((a, b) => {
    if (sortOrder === "price-asc") return a.price - b.price
    if (sortOrder === "price-desc") return b.price - a.price
    return 0
  })

  // Routes
  return (
    <Routes>
      <Route
        path="/"
        element={
          <main className="app-container">
            <header className="store-header">
              <SearchBar search={search} setSearch={setSearch} />

              <FilterBar
                categories={categories}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                sortOrder={sortOrder}
                setSortOrder={setSortOrder}
              />

              <h1>My Store</h1>
              <p>Discover our latest products</p>
            </header>

            {loading ? (
              <p className="loading">Loading products...</p>
            ) : error ? (
              <p className="error-message">{error}</p>
            ) : sortedProducts.length === 0 ? (
              <p className="empty-message">No matching products found.</p>
            ) : (
              <section className="products-grid">
                {sortedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </section>
            )}
          </main>
        }
      />

      <Route path="/products/:id" element={<ProductDetails />} />
    </Routes>
  )
}

export default App