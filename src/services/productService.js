const PRODUCTS_KEY = 'store_products'

const seedProducts = [
  { id: 'p1', name: 'Laptop', price: 999.99, quantity: 5 },

  { id: 'p2', name: 'Headphones', price: 199.5, quantity: 15 },

  { id: 'p3', name: 'Mouse', price: 49.0, quantity: 30 },

  { id: 'p4', name: 'Monitor', price: 249.99, quantity: 10 },
]

function load() {
  const raw = localStorage.getItem(PRODUCTS_KEY)

  if (!raw) {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(seedProducts))

    return seedProducts
  }

  return JSON.parse(raw)
}

function save(list) {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(list))
}

export function listProducts() {
  return load()
}

export function decrementStock(id, amount) {
  const products = load()

  const target = products.find((p) => p.id === id)

  if (!target) throw new Error('Not found')

  if (target.quantity < amount) throw new Error('Insufficient stock')

  target.quantity -= amount

  save(products)

  return target
}
