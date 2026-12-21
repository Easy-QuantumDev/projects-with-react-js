
function SearchBar({search,setSearch}){

    return(
        <>
        <input type="text"   placeholder="Search products..." className="header-search-bar" onChange={(e)=>setSearch(e.target.value)} value={search} />

        </>
    )
}
export default SearchBar