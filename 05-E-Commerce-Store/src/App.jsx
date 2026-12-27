import { getProducts, getProductCategories } from "../services/productApi"
import { useEffect, useState } from "react"
import { Route, Routes } from "react-router"

import ProductCard from "../Components/ProductCard"
import FilterBar from "../Components/FilterBar"
import SearchBar from "../Components/SearchBar"
import ProductDetails from "../pages/ProductDetail"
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
          <section className="products-section">
            <header className="store-header">
              <div className="store-heading">
                <span className="store-eyebrow">STORE CATALOG</span>
                <h1>Explore Products</h1>
                <p>Browse the collection and find your next favorite.</p>
              </div>

              <div className="store-controls">
                <SearchBar search={search} setSearch={setSearch} />
                <FilterBar
                  categories={categories}
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                  sortOrder={sortOrder}
                  setSortOrder={setSortOrder}
                />
              </div>
            </header>

            <div className="catalog-heading">
              <h2>Product collection</h2>
              {!loading && !error && (
                <span className="catalog-count">
                  {sortedProducts.length} products
                </span>
              )}
            </div>

            {loading ? (
              <p className="loading" role="status">Loading products...</p>
            ) : error ? (
              <p className="error-message" role="alert">{error}</p>
            ) : sortedProducts.length === 0 ? (
              <p className="empty-message">No matching products found.</p>
            ) : (
              <div className="products-grid">
                {sortedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </section>
        </main>
      }
    />
    <Route path="/products/:id" element={<ProductDetails />} />
  </Routes>
)

}

export default App