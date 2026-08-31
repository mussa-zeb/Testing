import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ProductCreate = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    imageUrl: "",
    price: "",
    category: "",
    notes: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/products/productCreate",
        {
          name: formData.name,
          imageUrl: formData.imageUrl,
          price: Number(formData.price),
          category: formData.category,
          notes: formData.notes,
        }
      );

      console.log("Product Response:", response.data);

      if (response.data.success) {
        alert("Product created successfully!");

        setFormData({
          name: "",
          imageUrl: "",
          price: "",
          category: "",
          notes: "",
        });

        navigate("/allproducts");
      } else {
        alert(response.data.message || "Product creation failed");
      }
    } catch (error) {
      console.log(
        "Product Create Error:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
          "Product creation failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* HEADER */}
      <div>
        <div>
          <h1>Create Product</h1>
        </div>

        <button
          type="button"
          onClick={() => navigate("/allproducts")}
        >
          All Products
        </button>
      </div>

      {/* FORM */}
      <div>
        <form onSubmit={handleSubmit}>
          {/* PRODUCT NAME */}
          <div>
            <label htmlFor="name">Product Name</label>
            <div>
              <input
                id="name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter product name"
                required
              />
            </div>
          </div>

          {/* IMAGE URL */}
          <div>
            <label htmlFor="imageUrl">Image URL</label>
            <div>
              <input
                id="imageUrl"
                type="url"
                name="imageUrl"
                value={formData.imageUrl}
                onChange={handleChange}
                placeholder="https://example.com/product.jpg"
                required
              />
            </div>
          </div>

          {/* PRICE */}
          <div>
            <label htmlFor="price">Price</label>
            <div>
              <input
                id="price"
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="Enter product price"
                min="0"
                required
              />
            </div>
          </div>

          {/* CATEGORY */}
          <div>
            <label htmlFor="category">Category</label>
            <div>
              <input
                id="category"
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="Enter category"
                required
              />
            </div>
          </div>

          {/* NOTES */}
          <div>
            <label htmlFor="notes">Notes</label>
            <div>
              <textarea
                id="notes"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows="5"
                placeholder="Enter product notes"
              />
            </div>
          </div>

          {/* SUBMIT */}
          <button type="submit" disabled={loading}>
            {loading ? "Creating Product..." : "Create Product"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProductCreate;