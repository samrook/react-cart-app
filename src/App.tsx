import {CartProvider, AppWithCart, type CartState} from './components';
import './App.css';

function App() {
  return (
    <CartProvider>
      <AppWithCart context={{ state: {} as CartState, dispatch: () => {} }} />
    </CartProvider>
  );
}

export default App;
