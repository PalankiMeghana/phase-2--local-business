/*import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

interface Product {
  id: number;
  name: string;
  price: string;
}

const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);

  // For now (Option A), backend isn't ready —
  // so we load dummy products to test UI.
  const loadProducts = () => {
    console.log("Loading products (UI test only — no backend)");

    // Dummy data to make UI look real
    const dummyProducts: Product[] = [
      { id: 1, name: "Sample Product 1", price: "199" },
      { id: 2, name: "Sample Product 2", price: "299" },
    ];

    setProducts(dummyProducts);
  };

  const deleteProduct = (id: number) => {
    console.log("Delete Product with ID:", id);

    // UI-only delete (remove from list)
    setProducts((prev) => prev.filter((p) => p.id !== id));

    alert("Product deleted (UI only — backend not connected yet).");
  };

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Products</h2>

      <Link to="/vendor/add-product">Add Product</Link>

      {products.map((p) => (
        <div
          key={p.id}
          style={{
            border: "1px solid black",
            margin: "10px",
            padding: "10px",
          }}
        >
          <h3>{p.name}</h3>
          <p>₹ {p.price}</p>
          <button onClick={() => deleteProduct(p.id)}>Delete</button>
        </div>
      ))}

      {products.length === 0 && (
        <p style={{ marginTop: "15px" }}>No products yet.</p>
      )}
    </div>
  );
};

export default Products; */
import React, { useEffect, useState } from "react";
import axios from "axios";

interface Product {
  id: number;
  name: string;
  price: number;
}

const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [businessId, setBusinessId] = useState<number | null>(null);

  useEffect(() => {
    const fetchMyBusinessAndProducts = async () => {
        const token = localStorage.getItem("auth_token");
        if (!token) return;

        try {
            // 1. Get my business ID
            const bizRes = await axios.get("http://localhost:5000/api/vendor/my-business", {
                headers: { Authorization: `Bearer ${token}` }
            });
            
            if (bizRes.data) {
                setBusinessId(bizRes.data.id);
                // 2. Get products for this business
                const prodRes = await axios.get(`http://localhost:5000/api/businesses/${bizRes.data.id}/products`);
                setProducts(prodRes.data);
            }
        } catch (err) {
            console.error("Error fetching data", err);
        }
    };
    fetchMyBusinessAndProducts();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2 className="text-2xl font-bold mb-4">Your Products</h2>
      {!businessId && <p>You haven't registered a business yet.</p>}
      
      <div className="grid gap-4">
        {products.map((p) => (
            <div key={p.id} className="border p-4 rounded shadow bg-white">
                <h3 className="font-bold">{p.name}</h3>
                <p>₹ {p.price}</p>
            </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
