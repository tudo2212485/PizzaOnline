import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Pizzas from './pages/Pizzas'
import Order from './pages/Order'
import About from './pages/About'
import OrderSuccess from './pages/OrderSuccess'

function App() {
    return (
        <Layout>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/pizzas" element={<Pizzas />} />
                <Route path="/order" element={<Order />} />
                <Route path="/about" element={<About />} />
                <Route path="/order-success/:orderId" element={<OrderSuccess />} />
            </Routes>
        </Layout>
    )
}

export default App





