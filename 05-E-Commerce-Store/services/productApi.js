import axios from 'axios'



const API_URL = "https://fakestoreapi.com"

export async function ProductApi(){

    const response = await axios.get(`${API_URL}/products`)

    const data = response.data
    return data

}

export async function getProductById(id){
    const response = await axios.get(`${API_URL}/products/${id}`)
    return response.data

}
export async function getProductCategory(){
    const response = await axios.get(`${API_URL}/products/categories`)
    return response.data
}
export async function getProductByCategory(category){
    const response = await axios.get(`${API_URL}/products/category/${category}`)
    return response.data
}

