import { AppWithCart } from './components';
import { CartProvider } from './providers';
import './App.css';

function App() {
  return (
    <CartProvider>
      <AppWithCart />
    </CartProvider>
  );
}

export default App;
