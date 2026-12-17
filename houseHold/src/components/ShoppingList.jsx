import ShoppingItem from "./ShoppingItem";

const itens = [
  { id: 1, name: "Arroz" },
  { id: 2, name: "Feijão" },
  { id: 3, name: "Macarrão" },
];

function ShoppingList() {
  return (
    <ul className="shopping-list">
      {itens.map((item) => (
        <ShoppingItem key={item.id} name={item.name} />
      ))}
    </ul>
  );
}

export default ShoppingList;
