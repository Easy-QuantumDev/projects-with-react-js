
function FilterBar({ categories, selectedCategory, setSelectedCategory,sortOrder,setSortOrder }) {
  const sortOptions = [
    { value: "default", label: "Default" },
    { value: "price-asc", label: "Price: Low to High" },
    { value: "price-desc", label: "Price: High to Low" }
  ]
  return (
    <div>
    {/* filter selection */}
    <select
      value={selectedCategory}
      onChange={(e) => setSelectedCategory(e.target.value)}
      >
      <option value="all">All Categories</option>

      {categories.map((category) => (
        <option key={category} value={category}>
          {category}
        </option>

))}


    </select>



  {/* sort selection */}    
    <select value={sortOrder} onChange={(e)=>setSortOrder(e.target.value)}>
    {sortOptions.map((option)=>{
      return(
      <option value={option.value} key={option.value}>{option.label}</option>
      )
    })}

    </select>

    </div>
  )
}

export default FilterBar
