import ProductList from './components/productlist'
import { products } from './data/product'

function App() {
  return (
    <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '24px 16px' }}>
      <header>
        <h1>Mini Katalog UMKM</h1>
        <p>Menampilkan {products.length} produk pilihan lokal</p>
      </header>


      <ProductList products={products} />
    </main>
  )
}

export default App