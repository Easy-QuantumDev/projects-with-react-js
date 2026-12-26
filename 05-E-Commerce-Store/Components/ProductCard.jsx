import {Link} from 'react-router'
import './ProductCard.css'

function ProductCard({ product }) {
  return (
    <div className="product-card">

      <img
        className="product-card-image"
        src={product.image}
        alt={product.title}
      />

      <h4 className="product-card-title">
        <Link to={`/products/${product.id}`}>{product.title}</Link>
      </h4>

      <p className="product-card-price">
        ${product.price}
      </p>

      <p className="product-card-info">
        {product.description}
      </p>

    </div>
  )
}

export default ProductCard
