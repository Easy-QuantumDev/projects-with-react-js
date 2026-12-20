function ProductCard({product}){
return(
    <div>
        <img src={product.image} alt={product.title} />
        <h4 className="product-card-title">{product.title}</h4>
        
        
        {/* inforimation */}
        <p className="product-card-info">{product.price}</p>
        
        <p className="product-card-info">{product.description}</p>



    </div>
)
}
export default ProductCard