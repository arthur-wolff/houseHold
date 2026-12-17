import BottomNav from "./components/BottomNav";
import AddItemBar from "./components/AddItemBar";
import ShoppingItem from "./components/ShoppingList";
import "./App.css";

function App() {
  return (
    <div className="App">
      <h1>Lista de Compras</h1>
      <ShoppingItem />
      <AddItemBar />
      <BottomNav />
    </div>
  );
}

export default App;
