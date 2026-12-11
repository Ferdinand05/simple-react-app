
import './App.css'
import { CartDrawer } from './components/CartDrawer'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { CartProvider } from './context/CartContext'
import { HomeProduct } from './pages/home/HomeProduct'

function App() {

  return (
    <>
      <CartProvider>
        <Navbar/>
        <HomeProduct></HomeProduct>
        <CartDrawer/>
        <Footer/>
      </CartProvider>
    </>
  )
}

export default App
