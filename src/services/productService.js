import apiClient from './apiClient.js'

export async function listProducts() {
  return await apiClient.getProducts()
}

export async function getProductById(id) {
  return await apiClient.getProduct(id)
}

export async function createProduct(productData) {
  return await apiClient.createProduct(productData)
}

export async function updateProduct(id, productData) {
  return await apiClient.updateProduct(id, productData)
}

export async function deleteProduct(id) {
  return await apiClient.deleteProduct(id)
}

export async function decrementStock(id, amount) {
  return await apiClient.updateProductStock(id, amount)
}
