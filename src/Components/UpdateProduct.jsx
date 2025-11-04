
import React from 'react';
import { useLoaderData } from 'react-router';
import { toast } from 'react-toastify';

const UpdateProduct = () => {

    const data = useLoaderData();
    const product = data?.result || data;
    console.log("Loaded product data for update:", product);


const handleSubmit = (e) => {
  e.preventDefault();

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
    created_at: new Date().toISOString(),
    status: "pending",
  };

  fetch(`http://localhost:3000/products/${product._id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
  })
    .then((res) => res.json())
    .then(() => {
      toast.success("Product updated successfully!");
    });
};




     return (
          <div className="card border border-gray-200 bg-base-100 w-full max-w-lg mx-auto shadow-2xl rounded-xl px-4 sm:px-0">
      <div className="card-body p-4 sm:p-6 relative">
        <h2 className="text-xl sm:text-2xl font-bold text-center mb-4 sm:mb-6">Update Product</h2>
        <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
          {/* Title Field */}
          <div>
            <label className="label py-1 sm:py-2">
              <span className="label-text font-medium text-sm sm:text-base">Product Title</span>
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
                <span className="label-text font-medium text-sm sm:text-base">Min Price (৳)</span>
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
                <span className="label-text font-medium text-sm sm:text-base">Max Price (৳)</span>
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

          {/* Email & Contact in Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4">
            <div>
              <label className="label py-1 sm:py-2">
                <span className="label-text font-medium text-sm sm:text-base">Email</span>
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
                <span className="label-text font-medium text-sm sm:text-base">Contact</span>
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

          {/* Category & Location in Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4">
            <div>
              <label className="label py-1 sm:py-2">
                <span className="label-text font-medium text-sm sm:text-base">Category</span>
              </label>
              <select
                defaultValue={product.category}
                name="category"
                
                required
                className="select select-bordered w-full text-sm sm:text-base h-10 sm:h-12 focus:outline-primary"
              >
                <option value="" disabled>Select category</option>
                <option value="Electronics">Electronics</option>
                <option value="Furniture">Furniture</option>
                <option value="Motorbike">Motorbike</option>
                <option value="Gaming">Gaming</option>
                <option value="Home Appliance">Home Appliance</option>
              </select>
            </div>
            <div>
              <label className="label py-1 sm:py-2">
                <span className="label-text font-medium text-sm sm:text-base">Location</span>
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

          {/* Condition & Usage in Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4">
            <div>
              <label className="label py-1 sm:py-2">
                <span className="label-text font-medium text-sm sm:text-base">Condition</span>
              </label>
              <select
                defaultValue={product.condition}
                name="condition"
                required
                className="select select-bordered w-full text-sm sm:text-base h-10 sm:h-12 focus:outline-primary"
              >
                <option value="" disabled>Select condition</option>
                <option value="fresh">Fresh (New)</option>
                <option value="used">Used</option>
              </select>
            </div>
            <div>
              <label className="label py-1 sm:py-2">
                <span className="label-text font-medium text-sm sm:text-base">Usage</span>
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
              <span className="label-text font-medium text-sm sm:text-base">Description</span>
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
              <span className="label-text font-medium text-sm sm:text-base">Product Image URL</span>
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
            Add Product
          </button>
        </form>
      </div>
    </div>
    );
};

export default UpdateProduct;