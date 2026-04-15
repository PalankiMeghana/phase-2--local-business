// import React, { useState } from "react";

// const AddProduct: React.FC = () => {
//   const [form, setForm] = useState({
//     name: "",
//     description: "",
//     price: ""
//   });

//   const [image, setImage] = useState<File | null>(null);

//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//   ) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();

//     // 🌟 OPTION A (UI testing only)
//     console.log("Product form submitted:", form, image);
//     alert("Product form submitted! Backend will be connected later.");

//     /* 
//     // 🌟 When backend is ready, uncomment this block:

//     const token = localStorage.getItem("token");
//     const business_id = localStorage.getItem("business_id");

//     const data = new FormData();
//     data.append("business_id", business_id || "");
//     Object.keys(form).forEach((key) => data.append(key, form[key]));
//     if (image) data.append("image", image);

//     try {
//       await axios.post(
//         "http://localhost:5000/product/add",
//         data,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             "Content-Type": "multipart/form-data"
//           }
//         }
//       );
//       alert("Product added!");
//     } catch (err) {
//       alert("Error adding product");
//     }
//     */
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Add Product</h2>

//       <form onSubmit={handleSubmit}>
//         <input
//           name="name"
//           placeholder="Product Name"
//           onChange={handleChange}
//         />
//         <br />

//         <textarea
//           name="description"
//           placeholder="Description"
//           onChange={handleChange}
//         ></textarea>
//         <br />

//         <input
//           name="price"
//           placeholder="Price"
//           onChange={handleChange}
//         />
//         <br />

//         <input
//           type="file"
//           onChange={(e) => setImage(e.target.files?.[0] || null)}
//         />
//         <br />

//         <button type="submit">Add Product</button>
//       </form>
//     </div>
//   );
// };

// export default AddProduct;
import React, { useState } from "react";
import axios from "axios";

const AddProduct: React.FC = () => {
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: ""
  });
  const [image, setImage] = useState<File | null>(null);
  // We need to know which business to add the product to
  const [businessId, setBusinessId] = useState<string>(""); 

  // Fetch the vendor's business ID on mount
  React.useEffect(() => {
    const fetchBusiness = async () => {
        const token = localStorage.getItem("auth_token");
        if(!token) return;
        try {
            const res = await axios.get("http://localhost:5000/api/vendor/my-business", {
                headers: { Authorization: `Bearer ${token}` }
            });
            if(res.data) setBusinessId(res.data.id);
        } catch(err) { console.error(err); }
    };
    fetchBusiness();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if(!businessId) {
        alert("You need to register a business first!");
        return;
    }

    const token = localStorage.getItem("auth_token");
    const formData = new FormData();
    formData.append("business_id", businessId);
    formData.append("name", form.name);
    formData.append("description", form.description);
    formData.append("price", form.price);
    if (image) formData.append("image", image);

    try {
      await axios.post("http://localhost:5000/api/products/add", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data"
        }
      });
      alert("Product added successfully!");
    } catch (err) {
      alert("Error adding product");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Product</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Product Name" onChange={handleChange} required /> <br/>
        <textarea name="description" placeholder="Description" onChange={handleChange}></textarea> <br/>
        <input name="price" placeholder="Price" type="number" onChange={handleChange} required /> <br/>
        <input type="file" onChange={(e) => setImage(e.target.files?.[0] || null)} /> <br/>
        <button type="submit">Add Product</button>
      </form>
    </div>
  );
};

export default AddProduct;