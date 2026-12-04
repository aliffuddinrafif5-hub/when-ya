
import MerchantList from './components/merchantlist';
import { merchants } from './data/merchant';
import './index.css';

function App() {
  return (
    <main className="app-container">
      <header className="app-header">
        <h1>Direktori Mitra UMKM</h1>
        <p>
          Temukan berbagai mitra UMKM terbaik di sekitar Anda.
        </p>
      </header>

      <MerchantList merchants={merchants} />
    </main>
  );
}

export default App;
