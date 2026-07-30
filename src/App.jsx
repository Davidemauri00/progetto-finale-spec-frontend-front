import './App.css'
import { BrowserRouter , Routes, Route } from 'react-router-dom';
import { GlobalProvider } from './context/GlobalContext';
import ProductListTech from './pages/tech/ProductListTech';
import ProductComparatorTech from './pages/tech/ProductComparatorTech';
import ProductDetailTech from './pages/tech/ProductDetailTech';
import DefaultLayout from './layout/DefaultLayout';

function App() {


  return (
    <GlobalProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<DefaultLayout />}>
            <Route path="/" element={<ProductListTech />}/>
            <Route path="/tech/:id" element={<ProductDetailTech />} />
            <Route path="/compare" element={<ProductComparatorTech />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </GlobalProvider>
  )
}

export default App
