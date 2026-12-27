import { useEffect, useState } from "react"
import { Link, useParams } from "react-router"
import { getProductById } from "../services/productApi"
import "./ProductDetail.css"

function ProductDetails() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    let active = true

    async function fetchProduct() {
      setLoading(true)
      setError("")
      setProduct(null)

      try {
        const data = await getProductById(id)
        if (active) setProduct(data)
      } catch (err) {
        if (active) setError(err.message)
      } finally {
        if (active) setLoading(false)
      }
    }

    fetchProduct()

    return () => {
      active = false
    }
  }, [id])

  return (
    <main className="detail-page">
      <Link to="/" className="detail-back">
        ← Back to store
      </Link>

      {loading ? (
        <p role="status">Loading product...</p>
      ) : error ? (
        <p role="alert">{error}</p>
      ) : !product ? (
        <p>Product not found.</p>
      ) : (
        <article className="detail-card">
          <div className="detail-image">
            <img src={product.image} alt={product.title} />
          </div>

          <div className="detail-info">
            <span className="detail-category">
              {product.category}
            </span>

            <h1>{product.title}</h1>

            {product.rating && (
              <p className="detail-rating">
                ★ {product.rating.rate} · {product.rating.count} reviews
              </p>
            )}

            <p className="detail-price">
              ${Number(product.price).toFixed(2)}
            </p>

            <div className="detail-description">
              <h2>Product details</h2>
              <p>{product.description}</p>
            </div>
          </div>
        </article>
      )}
    </main>
  )
}

export default ProductDetails