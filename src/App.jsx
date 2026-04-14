import { useState } from "react";
import Form from "./components/Form";
import "./App.css";

function App() {
  const [items, setItem] = useState([]);

  // ➕ Add Item
  const Newitem = ({ Name, Quantity, Prices }) => {
    setItem((prev) => [
      ...prev,
      { Name, Quantity: Number(Quantity), Prices: Number(Prices), buyQty: "" }
    ]);
  };

  const BuyHandler = (index, buyQty) => {
    const qty = Number(buyQty);

    if (qty <= 0 || isNaN(qty)) {
      alert("Enter valid quantity");
      return;
    }

    if (qty > items[index].Quantity) {
      alert("Not enough stock");
      return;
    }

    const updatedItems = items.map((item, i) => {
      if (i === index) {
        return {
          ...item,
          Quantity: item.Quantity - qty,
          buyQty: ""
        };
      }
      return item;
    });

    setItem(updatedItems);
  };


  const DeleteHandler = (index) => {
    const newItems = items.filter((_, i) => i !== index);
    setItem(newItems);
  };

  const handleQtyChange = (index, value) => {
    const updatedItems = items.map((item, i) => {
      if (i === index) {
        return { ...item, buyQty: value };
      }
      return item;
    });
    setItem(updatedItems);
  };

  return (
    <>
      <Form onAdd={Newitem} />

      {items.map((item, i) => (
        <div key={i}>
          <li>
            {item.Name} | Qty: {item.Quantity} | Price: {item.Prices}
          </li>

          <input
            type="number"
            placeholder="Enter qty to buy"
            value={item.buyQty}
            onChange={(e) => handleQtyChange(i, e.target.value)}
          />

          <button onClick={() => BuyHandler(i, item.buyQty)}>Buy</button>
          <button onClick={() => DeleteHandler(i)}>Delete</button>
        </div>
      ))}
    </>
  );
}

export default App;