/*import React, { useState } from "react";
import axios from "axios";

const AddBusiness: React.FC = () => {
  const [form, setForm] = useState({
    name: "",
    address: "",
    category: "",
    description: ""
  });

  const [logo, setLogo] = useState<File | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    console.log("Form submitted (backend not connected):", form, logo);
    alert("Frontend working — backend will connect later!");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add or Update Business</h2>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Business Name" onChange={handleChange} /><br/>
        <input name="address" placeholder="Address" onChange={handleChange} /><br/>
        <input name="category" placeholder="Category" onChange={handleChange} /><br/>
        <textarea name="description" placeholder="Description" onChange={handleChange}></textarea><br/>

        <input type="file" onChange={(e)=>setLogo(e.target.files?.[0] || null)} /><br/>

        <button type="submit">Save</button>
      </form>
    </div>
  );
};

export default AddBusiness; */
import React, { useState } from "react";
import axios from "axios";

const AddBusiness: React.FC = () => {
  const [form, setForm] = useState({
    name: "",
    address: "",
    category: "",
    description: "",
    city: "",
    phone: ""
  });
  const [logo, setLogo] = useState<File | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const token = localStorage.getItem("auth_token");
    if (!token) {
        alert("You must be logged in!");
        return;
    }

    const formData = new FormData();
    Object.keys(form).forEach(key => formData.append(key, form[key as keyof typeof form]));
    if (logo) formData.append("logo", logo);

    try {
      await axios.post("http://localhost:5000/api/vendor/businesses", formData, {
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "multipart/form-data"
        }
      });
      alert("Business added successfully!");
      // Optionally redirect
    } catch (err) {
      console.error(err);
      alert("Error adding business");
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h2 className="text-2xl font-bold mb-4">Add Business</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input className="w-full p-2 border rounded" name="name" placeholder="Business Name" onChange={handleChange} required />
        <input className="w-full p-2 border rounded" name="category" placeholder="Category (e.g. Food)" onChange={handleChange} required />
        <input className="w-full p-2 border rounded" name="address" placeholder="Address" onChange={handleChange} required />
        <input className="w-full p-2 border rounded" name="city" placeholder="City" onChange={handleChange} required />
        <input className="w-full p-2 border rounded" name="phone" placeholder="Phone" onChange={handleChange} />
        <textarea className="w-full p-2 border rounded" name="description" placeholder="Description" onChange={handleChange}></textarea>
        
        <label className="block text-sm font-medium">Logo / Image</label>
        <input type="file" onChange={(e)=>setLogo(e.target.files?.[0] || null)} />

        <button className="bg-blue-600 text-white px-4 py-2 rounded" type="submit">Save Business</button>
      </form>
    </div>
  );
};

export default AddBusiness;

