
import { getProducts } from '../services/productApi'
import ProductCard from '../Components/ProductCard'
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [products, setProducts] = useState([])
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(true)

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

  return (
    <>
      {loading ? (
        <p>Loading products...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        products.map((product) => (
         
            <ProductCard product={product} key={product.id}/>
        ))
      )}
    </>
  )
}

export default App
