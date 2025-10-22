import axios from 'axios'

const api = axios.create({
    baseURL: '/api',
    headers: {
        'Content-Type': 'application/json'
    }
})

export const pizzaAPI = {
    getAll: () => api.get('/pizzas'),
    getById: (id) => api.get(`/pizzas/${id}`)
}

export const toppingAPI = {
    getAll: () => api.get('/toppings')
}

export const priceAPI = {
    quote: (items, shippingMethod) => api.post('/price/quote', { items, shippingMethod })
}

export const orderAPI = {
    create: (orderData) => api.post('/orders', orderData),
    getById: (id) => api.get(`/orders/${id}`),
    getAll: (limit, offset) => api.get('/orders', { params: { limit, offset } })
}

export default api





