
import React, { useContext } from "react";
import { useLoaderData } from "react-router";
import { AuthContext } from "../Contexts/AuthContext";
import { toast } from "react-toastify";

const UpdateProduct = () => {
  // 🔑 Get user and accessToken from context
  const { user } = useContext(AuthContext); 
  const data = useLoaderData();
  const product = data?.result || data;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!user || !user.accessToken) {
        toast.error("User not authenticated. Please log in again.");
        return;
    }

    const formData = {
      title: e.target.title.value,
      price_min: parseInt(e.target.price_min.value),
      price_max: parseInt(e.target.price_max.value),
      email: e.target.email.value,
      seller_contact: e.target.seller_contact.value,
      category: e.target.category.value,
      location: e.target.location.value,
      condition: e.target.condition.value,
      usage: e.target.usage.value,
      description: e.target.description.value,
      image: e.target.image.value,
      updated_at: new Date().toISOString(),
      status: "pending", 
    };

    fetch(`http://localhost:3000/products/${product._id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        // ✅ ADDED Authorization header
        authorization: `Bearer ${user.accessToken}`, 
      },
      body: JSON.stringify(formData),
    })
      .then((res) => {
        if (res.status === 401 || res.status === 403) {
            toast.error("Authentication failed. Please log in.");
            throw new Error("Unauthorized/Forbidden");
        }
        if (!res.ok) {
            throw new Error(`HTTP error! Status: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        if (data.success && data.result.modifiedCount > 0) {
            toast.success("Product updated successfully!");
        } else if (data.success && data.result.modifiedCount === 0) {
            toast.info("No changes detected. Product is up to date.");
        } else {
            toast.error(data.message || "Failed to update product!");
        }
      })
      .catch((err) => {
        console.error("Fetch Error:", err);
        // Display a generic error only if it's not the specific one handled above
        if (err.message.includes("Something went wrong!")) return;
        toast.error("Something went wrong! Could not connect to server.");
      });
  };

  // ... rest of the component remains the same (JSX for the form)
  // ... (JSX is omitted here for brevity)

// Your JSX code remains here
return (
    <div className="card border border-gray-200 bg-base-100 w-full max-w-lg mx-auto shadow-2xl rounded-xl px-4 sm:px-0">
      <div className="card-body p-4 sm:p-6 relative">
        <h2 className="text-xl sm:text-2xl font-bold text-center mb-4 sm:mb-6">
          Update Product
        </h2>

        <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
          {/* Title */}
          <div>
            <label className="label py-1 sm:py-2">
              <span className="label-text font-medium text-sm sm:text-base">
                Product Title
              </span>
            </label>
            <input
              type="text"
              name="title"
              defaultValue={product.title}
              required
              className="input input-bordered w-full text-sm sm:text-base h-10 sm:h-12 focus:outline-primary"
              placeholder="Enter product title"
            />
          </div>

          {/* Price Range */}
          <div className="grid grid-cols-2 gap-2 sm:gap-4">
            <div>
              <label className="label py-1 sm:py-2">
                <span className="label-text font-medium text-sm sm:text-base">
                  Min Price (৳)
                </span>
              </label>
              <input
                type="number"
                name="price_min"
                defaultValue={product.price_min}
                required
                className="input input-bordered w-full text-sm sm:text-base h-10 sm:h-12 focus:outline-primary"
                placeholder="Min"
              />
            </div>
            <div>
              <label className="label py-1 sm:py-2">
                <span className="label-text font-medium text-sm sm:text-base">
                  Max Price (৳)
                </span>
              </label>
              <input
                type="number"
                name="price_max"
                defaultValue={product.price_max}
                required
                className="input input-bordered w-full text-sm sm:text-base h-10 sm:h-12 focus:outline-primary"
                placeholder="Max"
              />
            </div>
          </div>

          {/* Email & Contact */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4">
            <div>
              <label className="label py-1 sm:py-2">
                <span className="label-text font-medium text-sm sm:text-base">
                  Email
                </span>
              </label>
              <input
                type="email"
                name="email"
                defaultValue={product.email}
                required
                className="input input-bordered w-full text-sm sm:text-base h-10 sm:h-12 focus:outline-primary"
                placeholder="your@example.com"
              />
            </div>
            <div>
              <label className="label py-1 sm:py-2">
                <span className="label-text font-medium text-sm sm:text-base">
                  Contact
                </span>
              </label>
              <input
                type="tel"
                name="seller_contact"
                defaultValue={product.seller_contact}
                required
                className="input input-bordered w-full text-sm sm:text-base h-10 sm:h-12 focus:outline-primary"
                placeholder="01XXXXXXXXX"
              />
            </div>
          </div>

          {/* Category & Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4">
            <div>
              <label className="label py-1 sm:py-2">
                <span className="label-text font-medium text-sm sm:text-base">
                  Category
                </span>
              </label>
              <select
                defaultValue={product.category}
                name="category"
                required
                className="select select-bordered w-full text-sm sm:text-base h-10 sm:h-12 focus:outline-primary"
              >
                <option value="" disabled>
                  Select category
                </option>
                <option value="Electronics">Electronics</option>
                <option value="Furniture">Furniture</option>
                <option value="Motorbike">Motorbike</option>
                <option value="Gaming">Gaming</option>
                <option value="Home Appliance">Home Appliance</option>
              </select>
            </div>
            <div>
              <label className="label py-1 sm:py-2">
                <span className="label-text font-medium text-sm sm:text-base">
                  Location
                </span>
              </label>
              <input
                type="text"
                name="location"
                defaultValue={product.location}
                required
                className="input input-bordered w-full text-sm sm:text-base h-10 sm:h-12 focus:outline-primary"
                placeholder="City name"
              />
            </div>
          </div>

          {/* Condition & Usage */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4">
            <div>
              <label className="label py-1 sm:py-2">
                <span className="label-text font-medium text-sm sm:text-base">
                  Condition
                </span>
              </label>
              <select
                defaultValue={product.condition}
                name="condition"
                required
                className="select select-bordered w-full text-sm sm:text-base h-10 sm:h-12 focus:outline-primary"
              >
                <option value="" disabled>
                  Select condition
                </option>
                <option value="fresh">Fresh (New)</option>
                <option value="used">Used</option>
              </select>
            </div>
            <div>
              <label className="label py-1 sm:py-2">
                <span className="label-text font-medium text-sm sm:text-base">
                  Usage
                </span>
              </label>
              <input
                type="text"
                name="usage"
                defaultValue={product.usage}
                required
                className="input input-bordered w-full text-sm sm:text-base h-10 sm:h-12 focus:outline-primary"
                placeholder="e.g., 6 months"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="label py-1 sm:py-2">
              <span className="label-text font-medium text-sm sm:text-base">
                Description
              </span>
            </label>
            <textarea
              name="description"
              defaultValue={product.description}
              required
              rows="2"
              className="textarea textarea-bordered w-full text-sm sm:text-base focus:outline-primary"
              placeholder="Enter product description"
            ></textarea>
          </div>

          {/* Image URL */}
          <div>
            <label className="label py-1 sm:py-2">
              <span className="label-text font-medium text-sm sm:text-base">
                Product Image URL
              </span>
            </label>
            <input
              type="url"
              name="image"
              defaultValue={product.image}
              required
              className="input input-bordered w-full text-sm sm:text-base h-10 sm:h-12 focus:outline-primary"
              placeholder="https://example.com/image.jpg"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="btn btn-primary w-full mt-4 sm:mt-6 h-10 sm:h-12 text-sm sm:text-base"
          >
            Update Product
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateProduct;