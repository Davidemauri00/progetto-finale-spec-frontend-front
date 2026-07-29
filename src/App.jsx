import './App.css'
import { BrowserRouter , Routes, Route } from "react-router-dom";
import ProductList from './pages/ProductList';
import ProductComparator from './pages/ProductComparator';
import ProductDetail from './pages/ProductDetail';
import { GlobalProvider } from './context/GlobalContext';

function App() {


  return (
    <GlobalProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ProductList />}/>
          <Route path="/compare" element={<ProductComparator />} />
        </Routes>
      </BrowserRouter>
    </GlobalProvider>
  )
}

export default App
