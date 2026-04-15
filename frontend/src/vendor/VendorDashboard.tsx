import React from "react";
import { Link } from "react-router-dom";

const VendorDashboard: React.FC = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Vendor Dashboard</h2>

      <ul>
        <li>
          <Link to="/vendor/add-business">Add / Update Business</Link>
        </li>
        <li>
          <Link to="/vendor/products">Manage Products</Link>
        </li>
      </ul>
    </div>
  );
};

export default VendorDashboard;
