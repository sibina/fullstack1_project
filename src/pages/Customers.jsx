import React, { useEffect, useState } from "react";
import axios from "axios";

function Customers() {

  const [customers, setCustomers] = useState([]);
  const [name, setName] = useState("");

  const fetchCustomers = async () => {
    const res = await axios.get("http://localhost:5000/customers");
    setCustomers(res.data);
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const addCustomer = async () => {
    await axios.post("http://localhost:5000/customers", { Name: name });
    setName("");
    fetchCustomers();
  };

  const deleteCustomer = async (id) => {
    await axios.delete(`http://localhost:5000/customers/${id}`);
    fetchCustomers();
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Customer Management</h2>

      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={addCustomer}>Add</button>

      <ul>
        {customers.map((c) => (
          <li key={c.Id}>
            {c.Name}
            <button onClick={() => deleteCustomer(c.Id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Customers;
