function ShoppingItem({ name }) {
  return (
    <li className="shopping-item">
      <input type="checkbox" className="shopping-item-checkbox" />
      <span className="shopping-item-name">{name}</span>
      <button className="edit-item">✏️</button>
    </li>
  );
}

export default ShoppingItem;
