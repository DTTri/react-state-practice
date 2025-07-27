import { useState } from "react";
import "./style.css";

const TAX_RATE = 0.1; // 10% tax

function ShoppingCart() {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [tax, setTax] = useState(0);

  function addItem(item) {
    setItems([...items, item]);
    setTotal(total + item.price);
    setTax((total + item.price) * TAX_RATE);
  }

  function removeItem(id) {
    const item = items.find((i) => i.id === id);
    setItems(items.filter((i) => i.id !== id));
    setTotal(total - item.price);
    setTax((total - item.price) * TAX_RATE);
  }

  return (
    <div className="cart">
      <div className="items">
        <button
          onClick={() =>
            addItem({ id: Date.now(), name: "T-Shirt", price: 20 })
          }
        >
          Add T-Shirt ($20)
        </button>
        <button
          onClick={() => addItem({ id: Date.now(), name: "Hat", price: 15 })}
        >
          Add Hat ($15)
        </button>
      </div>

      <ul className="cart-items">
        {items.map((item) => (
          <li key={item.id}>
            {item.name} - ${item.price}
            <button onClick={() => removeItem(item.id)}>Remove</button>
          </li>
        ))}
      </ul>

      <div className="summary">
        <p>Total: ${total.toFixed(2)}</p>
        <p>Tax: ${tax.toFixed(2)}</p>
        <p>Final Total: ${(total + tax).toFixed(2)}</p>
      </div>
    </div>
  );
}

export default function Ex04() {
  return <ShoppingCart />;
}
