import { Route, Routes } from 'react-router'
import './App.css'
import Home from './pages/Home'
import ProductView from './pages/ProductView'
import EditProduct from './pages/EditProduct'


// remove unwanted imports => alt + shift + o  

function App() {
  return (
    <>

    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/:id" element={<ProductView/>}/>
      <Route path="/edit/:id" element={<EditProduct/>}/>
    </Routes>

    </>
  )
}

export default App
