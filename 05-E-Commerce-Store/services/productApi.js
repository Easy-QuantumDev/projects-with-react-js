
import axios from "axios";

const API_URL = "https://fakestoreapi.com";

export async function getProducts() {
  const response = await axios.get(`${API_URL}/products`);
  return response.data;
}

export async function getProductById(id) {
  const response = await axios.get(`${API_URL}/products/${id}`);
  return response.data;
}

export async function getProductCategories() {
  const response = await axios.get(`${API_URL}/products/categories`);
  return response.data;
}

export async function getProductsByCategory(category) {
  const response = await axios.get(
    `${API_URL}/products/category/${encodeURIComponent(category)}`
  );
  return response.data;
}
