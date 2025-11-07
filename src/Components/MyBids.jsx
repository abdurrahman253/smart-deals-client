import React, { useContext, useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import { AuthContext } from '../Contexts/AuthContext';

const MyBids = () => {
    const { user } = useContext(AuthContext);
    const [bids, setBids] = useState([])



    useEffect(() => {
  const fetchBids = async () => {
    if (!user?.email) return;

    // ✅ Get Firebase token
    const token = await user.getIdToken();

    const res = await fetch(`http://localhost:3000/bids?email=${user.email}`, {
      headers: {
        authorization: `Bearer ${token}`, 
      },
    });

    if (!res.ok) {
      console.error("Failed to fetch bids:", res.statusText);
      setBids([]);
      return;
    }

    const data = await res.json();
    setBids(data.result || []);
  };

  fetchBids();
}, [user?.email]);



    const handleDeleteBid = (_id) => {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!"
  }).then((result) => {
    if (result.isConfirmed) {
      fetch(`http://localhost:3000/bids/${_id}`, { 
        method: 'DELETE' 
      })
      .then(res => res.json())
      .then(data => {
        console.log("Delete response:", data);

      
        if (data.success && data.result?.deletedCount > 0) {
          Swal.fire("Deleted!", "Your bid has been deleted.", "success");
          setBids(prev => prev.filter(bid => bid._id !== _id));
        }
   
        else if (data.success && data.deletedCount > 0) {
          Swal.fire("Deleted!", "Your bid has been deleted.", "success");
          setBids(prev => prev.filter(bid => bid._id !== _id));
        }
        else {
          Swal.fire("Failed!", "Could not delete bid.", "error");
        }
      })
      .catch(err => {
        console.error("Delete error:", err);
        Swal.fire("Error!", "Something went wrong.", "error");
      });
    }
  });
};

    return (
        // Start of updated JSX structure
        <div className="max-w-7xl mx-auto mt-8">
            {bids.length > 0 ? (
                <div className="bg-white shadow-2xl rounded-3xl p-6 sm:p-8 lg:p-12">
                    {/* Header Section */}
                    <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
                        <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 flex items-center gap-3">
                            {/* Replace with actual imported icon if needed, or remove the space */}
                            {/* <TrendingUp className="w-8 h-8 text-primary" /> */} 
                            My Active Bids
                            <span className="badge badge-primary badge-lg">{bids.length}</span>
                        </h3>
                    </div>

                    {/* Table Section */}
                    <div className="overflow-x-auto rounded-2xl border border-base-300">
                        <table className="table table-zebra">
                            {/* Head */}
                            <thead className="bg-base-200">
                                <tr>
                                    <th className="text-base">#</th>
                                    <th className="text-base">Product</th>
                                    <th className="text-base">Seller</th>
                                    <th className="text-base">Bid Amount</th>
                                    <th className="text-base">Status</th>
                                    <th className="text-base">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {/* Rows */}
                                {bids.map((bid, index) => (
                                    <tr key={bid._id} className="hover">
                                        <th className="font-bold">{index + 1}</th>
                                        {/* Product Details (Adapt these fields based on what's in your bid object) */}
                                        <td>
                                            <div className="flex items-center gap-3">
                                                <div className="avatar">
                                                    <div className="mask mask-squircle h-12 w-12">
                                                        <img
                                                            // Using a placeholder image, update this to bid.product_image or similar
                                                            src={bid.product_image || "https://img.daisyui.com/images/profile/demo/5@94.webp"}
                                                            alt={bid.product_name || "Product Image"} 
                                                        />
                                                    </div>
                                                </div>
                                                <div>
                                                    <div className="font-bold">{bid.product_name || "Product Name"}</div>
                                                    {/* Replace with a relevant product detail, e.g., category or deadline */}
                                                    <div className="text-sm opacity-50">{bid.product_category || "Category"}</div> 
                                                </div>
                                            </div>
                                        </td>
                                        {/* Seller Details (Adapt these fields based on what's in your bid object) */}
                                        <td>
                                            <div className="font-bold">{bid.seller_name || "Seller Name"}</div>
                                            <span className="badge badge-ghost badge-sm">{bid.seller_email || "Seller Email"}</span>
                                        </td>
                                        {/* Bid Amount */}
                                        <td>
                                            <span className="font-bold text-lg text-primary">
                                                {/* Assuming bid_price is a number, adding formatting like in the example */}
                                                ${bid.bid_price.toLocaleString()} 
                                            </span>
                                        </td>
                                        {/* Status */}
                                        <td>
                                            <div
                                                className={`badge ${
                                                    bid.status === "accepted"
                                                        ? "badge-success"
                                                        : bid.status === "rejected"
                                                        ? "badge-error"
                                                        : "badge-warning" // Default to warning for 'pending' or others
                                                } badge-lg`}
                                            >
                                                {bid.status || "pending"}
                                            </div>
                                        </td>
                                        {/* Actions */}
                                        <th>
                                            {/* Only allow deletion if the bid is pending? You might want to adjust this logic */}
                                            {bid.status === 'pending' && (
                                                <button
                                                    onClick={() => handleDeleteBid(bid._id)}
                                                    className="btn btn-outline btn-error btn-sm"
                                                >
                                                    Remove Bid
                                                </button>
                                            )}
                                        </th>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            ) : (
                 // Empty state placeholder
                <div className="text-center py-20 bg-white shadow-xl rounded-3xl">
                    <h3 className="text-xl font-semibold text-gray-500">You haven't placed any bids yet.</h3>
                    <p className="text-gray-400 mt-2">Time to explore some items!</p>
                </div>
            )}
        </div>
    );
};

export default MyBids;