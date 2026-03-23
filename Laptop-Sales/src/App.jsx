import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [laptops, setLaptops] = useState([]);
  const [form, setForm] = useState({ brand: "", model: "", price: "" });
  const [editId, setEditId] = useState(null);

  const API = "http://localhost:1111/api/laptops";

  // GET
  const fetchData = async () => {
    const res = await axios.get(API);
    console.log("res",res.data);
    setLaptops(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // POST / PUT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await axios.put(`${API}/${editId}`, form);
      setEditId(null);
    } else {
      await axios.post(API, form);
    }

    setForm({ brand: "", model: "", price: "" });
    fetchData();
  };

  // DELETE
  const handleDelete = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchData();
  };

  // Update
  const handleEdit = (lap) => {
    setForm(lap);
    setEditId(lap.id);
  };

  return (
    <div className="container">
      <h2>Laptop Sales CRUD</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Brand"
          value={form.brand}
          onChange={(e) => setForm({ ...form, brand: e.target.value })}
        />
        <input
          placeholder="Model"
          value={form.model}
          onChange={(e) => setForm({ ...form, model: e.target.value })}
        />
        <input
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />

        <button type="submit">
          {editId ? "Update" : "Add"}
        </button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Brand</th>
            <th>Model</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {laptops.map((lap) => (
            <tr key={lap.id}>
              <td>{lap.brand}</td>
              <td>{lap.model}</td>
              <td>{lap.price}</td>
              <td>
                <button onClick={() => handleEdit(lap)}>Edit</button>
                <button onClick={() => handleDelete(lap.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;