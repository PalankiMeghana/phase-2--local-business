/*import React, { useState } from "react";

const VendorLogin: React.FC = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    // 🔥 Option A testing: No backend, just UI check
    console.log("Vendor Login Submitted:", { email, password });
    alert("Frontend login working! Backend will be connected later.");

    
    try {
      const res = await axios.post("http://localhost:5000/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      if (res.data.role === "vendor") {
        window.location.href = "/vendor/dashboard";
      } else {
        alert("Not a vendor account!");
      }
    } catch (err) {
      alert("Invalid login!");
    }
    
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Vendor Login</h2>

      <form onSubmit={handleLogin}>
        <input
          placeholder="Email"
          type="email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />

        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default VendorLogin;
*/
import React, { useState } from "react";
import axios from "axios";

// Using direct axios for simplicity in this isolated component
// Ideally use your api.ts, but this ensures it works immediately.
const VendorLogin: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password
      });

      // Save token
      localStorage.setItem("auth_token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      if (res.data.user.role === "vendor") {
        window.location.href = "/dashboard"; // Redirect to dashboard
      } else {
        alert("This account is not a vendor account!");
      }
    } catch (err) {
      alert("Invalid login credentials!");
      console.error(err);
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px", margin: "auto" }}>
      <h2 className="text-2xl font-bold mb-4">Vendor Login</h2>
      <form onSubmit={handleLogin} className="space-y-4">
        <input 
          className="w-full p-2 border rounded"
          placeholder="Email" 
          type="email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)} 
        />
        <input 
          className="w-full p-2 border rounded"
          type="password" 
          placeholder="Password" 
          value={password}
          onChange={(e)=>setPassword(e.target.value)} 
        />
        <button className="w-full bg-blue-600 text-white p-2 rounded" type="submit">
          Login
        </button>
      </form>
    </div>
  );
};

export default VendorLogin;