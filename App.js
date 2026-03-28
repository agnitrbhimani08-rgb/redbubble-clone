import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  const fetchProducts = async () => {
    const res = await axios.get("http://localhost:5000/api/products");
    setProducts(res.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const addProduct = async () => {
    await axios.post("http://localhost:5000/api/products", {
      name,
      price,
      image
    });
    fetchProducts();
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Redbubble Clone</h1>

      <h3>Add Product</h3>
      <input placeholder="Name" onChange={e => setName(e.target.value)} />
      <input placeholder="Price" onChange={e => setPrice(e.target.value)} />
      <input placeholder="Image URL" onChange={e => setImage(e.target.value)} />
      <button onClick={addProduct}>Add</button>

      <h3>Products</h3>
      {products.map(p => (
        <div key={p._id}>
          <h4>{p.name}</h4>
          <p>₹{p.price}</p>
          <img src={p.image} width="100" />
        </div>
      ))}
    </div>
  );
}

export default App;
