import apiClient from './apiClient.js'

export async function createOrder(userId) {
  return await apiClient.createOrder(userId)
}

export async function getOrderById(orderId) {
  return await apiClient.getOrder(orderId)
}

export async function getUserOrders(userId) {
  return await apiClient.getUserOrders(userId)
}

export async function getAllOrders() {
  return await apiClient.getAllOrders()
}

export async function updateOrderStatus(orderId, status) {
  return await apiClient.updateOrderStatus(orderId, status)
}