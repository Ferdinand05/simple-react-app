
import './App.css'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { HomeProduct } from './pages/home/HomeProduct'

function App() {

  return (
    <>
      <Navbar/>
      <HomeProduct></HomeProduct>
      <Footer/>
    </>
  )
}

export default App
