import apiClient from './apiClient.js'

export async function addToCart(userId, productId, quantity = 1) {
  return await apiClient.addToCart(userId, productId, quantity)
}

export async function updateCartItemQuantity(userId, productId, quantity) {
  return await apiClient.updateCartItem(userId, productId, quantity)
}

export async function removeFromCart(userId, productId) {
  return await apiClient.removeFromCart(userId, productId)
}

export async function getCartItems(userId) {
  return await apiClient.getCart(userId)
}

export async function clearCart(userId) {
  return await apiClient.clearCart(userId)
}

export function getCartTotal(items) {
  return items.reduce((total, item) => total + (item.price * item.quantity), 0)
}

export function getCartItemCount(items) {
  return items.reduce((count, item) => count + item.quantity, 0)
}