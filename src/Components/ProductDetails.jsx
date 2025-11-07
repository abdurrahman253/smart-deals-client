import React, { useEffect, useContext, useRef, useState } from "react";
import {
  ArrowLeft,
  MapPin,
  Tag,
  Clock,
  User,
  Phone,
  Mail,
  Calendar,
  TrendingUp,
  Award,
  Shield,
  Pencil,
  Download,
  Trash2,
  Tags,
  PackageCheck,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router";
import { AuthContext } from "../Contexts/AuthContext";
import Swal from "sweetalert2";
import toast from "react-hot-toast";


const ProductDetails = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const bidModalRef = useRef(null);
  const [bids, setBids] = useState([]);
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [product, setProduct] = useState(null);
  const [refetch, setRefetch] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    fetch(`http://localhost:3000/products/bids/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.result && Array.isArray(data.result)) {
          setBids(data.result);
        } else {
          setBids([]);
        }
      })
      .catch((err) => {
        console.error("Error fetching bids:", err);
        setBids([]);
      });
  }, [ id]);

  // Fetch product details
  useEffect(() => {
    fetch(`http://localhost:3000/products/${id}`, {
      headers: {
        authorization: `Bearer ${user.accessToken}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setProduct(data.result);
        console.log("Api called!");
        console.log(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching product:", err);
        setLoading(false);
      });
  }, [user, id, refetch]);

  const handleDelete = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:3000/products/${product._id}`, {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
        })
          .then((res) => res.json())
          .then((data) => {
            navigate("/allProducts");
            Swal.fire({
              title: "Deleted!",
              text: "Your product has been deleted successfully.",
              icon: "success",
            });
          })
          .catch((err) => {
            console.error(err);
          });
      }
    });
  };

  const handleBidModalOpen = () => {
    bidModalRef.current.showModal();
  };

  const handleBidSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const contact = e.target.contact.value;
    const bid = parseInt(e.target.bid.value);

    const submittedBid = {
      product: id,
      buyer_name: name,
      buyer_email: email,
      buyer_image:
        user?.photoURL || "https://i.ibb.co/L8T65H3/default-user-icon.jpg",
      buyer_contact: contact,
      bid_price: bid,
      status: "pending",
    };

    fetch("http://localhost:3000/bids", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(submittedBid),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          bidModalRef.current.close();
          Swal.fire({
            position: "top",
            icon: "success",
            title: "Your bid has been placed successfully!",
            showConfirmButton: false,
            timer: 1500,
          });

          const finalBidForState = { ...submittedBid, _id: data.insertedId };

          setBids((prevBids) => {
            const newBids = [...prevBids, finalBidForState].sort(
              (a, b) => b.bid_price - a.bid_price
            );
            return newBids;
          });
        }
      })
      .catch((error) => console.error("Bid submission failed:", error));
  };
  const handleDownload = () => {
    if (!product?._id) return toast.error("Product not found!");

    const downloadData = {
      name: product.title,
      downloads: product.downloads,
      created_by: product.email,
      description: product.description,
      thumbnail: product.image,
      created_at: new Date(),
      downloaded_by: user.email,
    };

    fetch(`http://localhost:3000/downloads/${product._id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(downloadData),
    })
      .then((res) => res.json())
      .then(() => {
        toast.success("Product downloaded successfully!");
        setRefetch(!refetch);
      })
      .catch((err) => console.error("Download failed:", err));
  };


  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen space-y-3">
        <div className="w-14 h-14 border-4 border-t-transparent border-indigo-600 rounded-full animate-spin"></div>
        <p className="text-indigo-600 font-semibold tracking-wide animate-pulse">
          Loading, please wait...
        </p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center container mx-auto px-4">
        <div className="text-center p-8 md:p-12 bg-gradient-to-br from-base-100 to-base-200 shadow-2xl rounded-2xl max-w-md">
          <div className="text-6xl mb-4">💔</div>
          <p className="text-xl font-semibold text-gray-700 mb-2">
            Product Not Found
          </p>
          <p className="text-gray-500 mb-6">
            The item may have been removed or doesn't exist.
          </p>
          <Link to="/allProducts" className="btn btn-primary btn-wide">
            Browse All Products
          </Link>
        </div>
      </div>
    );
  }

  const isSeller = user && user.email === product.email;
  const highestBid =
    bids.length > 0 ? Math.max(...bids.map((b) => b.bid_price)) : 0;

  return (
    <div className="bg-gradient-to-b from-base-200 to-base-100 min-h-screen">
      {/* Bid Modal */}
      <dialog ref={bidModalRef} className="modal modal-bottom sm:modal-middle">
        <div className="modal-box max-w-lg shadow-2xl">
          <div className="text-center mb-6">
            <div className="inline-block p-3 bg-primary/10 rounded-full mb-3">
              <TrendingUp className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-bold text-2xl text-gray-800">
              Place Your Bid
            </h3>
            <p className="text-sm text-gray-500 mt-2">
              Make an offer the seller can't resist!
            </p>
          </div>

          <form onSubmit={handleBidSubmit} className="space-y-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Full Name</span>
              </label>
              <input
                type="text"
                name="name"
                className="input input-bordered w-full focus:input-primary"
                readOnly
                defaultValue={user?.displayName || ""}
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Email Address</span>
              </label>
              <input
                type="email"
                name="email"
                className="input input-bordered w-full focus:input-primary"
                readOnly
                defaultValue={user?.email || ""}
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Contact Number</span>
              </label>
              <input
                type="text"
                name="contact"
                className="input input-bordered w-full focus:input-primary"
                placeholder="Enter your phone number"
                required
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">
                  Your Bid Amount (৳)
                </span>
              </label>
              <input
                type="number"
                name="bid"
                className="input input-bordered w-full focus:input-primary text-lg font-semibold"
                placeholder="Enter your offer price"
                min={product.price_min || 0}
                required
              />
              <label className="label">
                <span className="label-text-alt text-gray-500">
                  Min: ৳{product.price_min?.toLocaleString() || "0"}
                </span>
                {highestBid > 0 && (
                  <span className="label-text-alt text-success font-semibold">
                    Highest: ৳{highestBid.toLocaleString()}
                  </span>
                )}
              </label>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={() => bidModalRef.current.close()}
                className="btn btn-outline flex-1"
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary flex-1">
                Place Bid
              </button>
            </div>
          </form>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6 sm:py-8 lg:py-12">
        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto mb-6">
          <Link
            to="/allProducts"
            className="inline-flex items-center text-sm text-gray-600 hover:text-primary transition-colors font-medium group"
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Products
          </Link>
        </div>

        {/* Product Card */}
        <div className="max-w-7xl mx-auto bg-white shadow-2xl rounded-3xl overflow-hidden">
          {/* Status Badge */}
          <div className="relative">
            <div className="absolute top-6 right-6 z-10">
              <div
                className={`badge badge-lg font-bold text-white shadow-lg gap-2 px-4 py-3 ${
                  product.status === "sold" ? "bg-error" : "bg-success"
                }`}
              >
                <Shield className="w-4 h-4" />
                {product.status ? product.status.toUpperCase() : "AVAILABLE"}
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-0">
            {/* Left: Image Section */}
            <div className="relative bg-gradient-to-br from-base-200 to-base-300 p-6 sm:p-8 lg:p-12">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-xl border-4 border-white">
                <img
                  src={
                    product.image ||
                    "https://images.unsplash.com/photo-1517446349942-f81d5963503a?q=80&w=1974&auto=format&fit=crop"
                  }
                  alt={product.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Right: Product Info */}
            <div className="p-6 sm:p-8 lg:p-12 flex flex-col">
              <div className="flex-1 space-y-6">
              <div className="space-y-4 border-b pb-4">
  {/* Product Title (Main focus) */}
  <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
    {product.title}
  </h1>

  {/* Details Row (Simple and clean) */}
  <div className="flex items-center gap-4 text-sm text-gray-600 font-medium">
    
    {/* Category */}
    <div className="flex items-center gap-1">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
      </svg>
      <span>{product.category || "General"}</span>
    </div>
    
    {/* Condition */}
    <span className="text-gray-400">|</span>
    <div className="flex items-center gap-1">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <span>{product.condition || "Used"}</span>
    </div>
    
    {/* Downloads/Views (Highlighted) */}
    <span className="text-gray-400">|</span>
    <div className="flex items-center gap-1 font-semibold text-indigo-600">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
      </svg>
      <span>{product.downloads} Downloads</span>
    </div>
  </div>
</div>

                {/* Price Card */}
                <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl p-6 border-2 border-primary/20">
                  <div className="flex items-center gap-2 text-gray-600 mb-2">
                    <TrendingUp className="w-5 h-5" />
                    <span className="font-semibold">Bidding Range</span>
                  </div>
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl sm:text-4xl font-bold text-primary">
                      ৳{product.price_min?.toLocaleString() || "0"}
                    </span>
                    <span className="text-2xl text-gray-400">-</span>
                    <span className="text-3xl sm:text-4xl font-bold text-primary">
                      ৳{product.price_max?.toLocaleString() || "N/A"}
                    </span>
                  </div>
                  {highestBid > 0 && (
                    <div className="mt-3 pt-3 border-t border-primary/20">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">
                          Highest Bid:
                        </span>
                        <span className="text-xl font-bold text-success">
                          ৳{highestBid.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-3 bg-base-100 rounded-xl">
                    <div className="p-2 bg-secondary/10 rounded-lg">
                      <Clock className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Condition</p>
                      <p className="font-semibold text-gray-800">
                        {product.condition || "N/A"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-base-100 rounded-xl">
                    <div className="p-2 bg-secondary/10 rounded-lg">
                      <MapPin className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Location</p>
                      <p className="font-semibold text-gray-800">
                        {product.location || "N/A"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-base-100 rounded-xl">
                    <div className="p-2 bg-secondary/10 rounded-lg">
                      <Tag className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Usage</p>
                      <p className="font-semibold text-gray-800">
                        {product.usage || "N/A"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-base-100 rounded-xl">
                    <div className="p-2 bg-secondary/10 rounded-lg">
                      <Calendar className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Posted</p>
                      <p className="font-semibold text-gray-800">
                        {product.created_at
                          ? new Date(product.created_at).toLocaleDateString(
                              "en-US",
                              {
                                month: "short",
                                day: "numeric",
                              }
                            )
                          : "N/A"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-6 space-y-3">
                  {isSeller ? (
                    <button
                      className="btn btn-warning btn-lg w-full text-base font-bold"
                      disabled
                    >
                      <Award className="w-5 h-5" />
                      This is Your Product
                    </button>
                  ) : (
                    <button
                      onClick={handleBidModalOpen}
                      className="btn btn-primary btn-lg w-full text-base font-bold hover:shadow-lg transition-shadow"
                    >
                      <TrendingUp className="w-5 h-5" />
                      Place Bid Now
                    </button>
                  )}

                  <div className="grid grid-cols-3 gap-4 mt-4">
                    {/* Update Button */}
                    <Link
                      to={`/updateProduct/${product._id}`}
                      title="Edit this product"
                      className="flex items-center justify-center gap-2 py-2 px-4 rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 text-white font-semibold shadow-md hover:scale-105 hover:shadow-lg transition-transform duration-200"
                    >
                      <Pencil size={18} />
                      Update
                    </Link>

                    {/* Download Button */}
                    <button
                      onClick={handleDownload}
                      title="Download product details"
                      className="flex items-center justify-center gap-2 py-2 px-4 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold shadow-md hover:scale-105 hover:shadow-lg transition-transform duration-200"
                    >
                      <Download size={18} />
                      Download
                    </button>

                    {/* Delete Button */}
                    <button
                      onClick={handleDelete}
                      title="Delete this product"
                      className="flex items-center justify-center gap-2 py-2 px-4 rounded-full bg-gradient-to-r from-rose-500 to-red-600 text-white font-semibold shadow-md hover:scale-105 hover:shadow-lg transition-transform duration-200"
                    >
                      <Trash2 size={18} />
                      Delete
                    </button>
                  </div>
                </div>
              </div>

              {/* Seller Card */}
              <div className="mt-8 p-5 bg-gradient-to-br from-base-200 to-base-300 rounded-2xl border border-base-300">
                <h3 className="font-bold text-sm text-gray-600 mb-3 flex items-center gap-2">
                  <User className="w-4 h-4" />
                  SELLER INFORMATION
                </h3>
                <div className="flex items-center gap-4">
                  <div className="avatar">
                    <div className="w-16 h-16 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                      <img
                        alt={product.seller_name || "Seller"}
                        src={
                          product.seller_image ||
                          "https://i.ibb.co/L8T65H3/default-user-icon.jpg"
                        }
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-gray-800 text-lg truncate">
                      {product.seller_name || "Anonymous Seller"}
                    </p>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p className="flex items-center gap-2 truncate">
                        <Phone className="w-3 h-3 flex-shrink-0" />
                        <span className="truncate">
                          {product.seller_contact || "N/A"}
                        </span>
                      </p>
                      <p className="flex items-center gap-2 truncate">
                        <Mail className="w-3 h-3 flex-shrink-0" />
                        <span className="truncate">
                          {product.email || "N/A"}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Description Section */}
          <div className="p-6 sm:p-8 lg:p-12 bg-base-50 border-t">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-gray-900 flex items-center gap-3">
              <div className="w-1 h-8 bg-primary rounded-full"></div>
              Product Description
            </h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                {product.description ||
                  "No detailed description provided for this product. Please contact the seller for more information."}
              </p>
            </div>
          </div>
        </div>

        {/* Bids Section */}
        {bids.length > 0 && (
          <div className="max-w-7xl mx-auto mt-8">
            <div className="bg-white shadow-2xl rounded-3xl p-6 sm:p-8 lg:p-12">
              <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 flex items-center gap-3">
                  <TrendingUp className="w-8 h-8 text-primary" />
                  Active Bids
                  <span className="badge badge-primary badge-lg">
                    {bids.length}
                  </span>
                </h3>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-base-300">
                <table className="table table-zebra">
                  <thead className="bg-base-200">
                    <tr>
                      <th className="text-base">#</th>
                      <th className="text-base">Buyer</th>
                      <th className="text-base">Email</th>
                      <th className="text-base">Bid Amount</th>
                      <th className="text-base">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bids.map((bid, index) => (
                      <tr key={bid._id} className="hover">
                        <th className="font-bold">{index + 1}</th>
                        <td>
                          <div className="flex items-center gap-3">
                            <div className="avatar">
                              <div className="mask mask-squircle h-12 w-12">
                                <img
                                  src={
                                    bid.buyer_image ||
                                    "https://i.ibb.co/L8T65H3/default-user-icon.jpg"
                                  }
                                  alt={bid.buyer_name}
                                />
                              </div>
                            </div>
                            <div>
                              <div className="font-bold">{bid.buyer_name}</div>
                              <div className="text-sm opacity-50">
                                {bid.buyer_contact || "No contact"}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="text-gray-600">{bid.buyer_email}</td>
                        <td>
                          <span className="font-bold text-lg text-primary">
                            ৳{bid.bid_price.toLocaleString()}
                          </span>
                        </td>
                        <td>
                          <div
                            className={`badge ${
                              bid.status === "accepted"
                                ? "badge-success"
                                : bid.status === "rejected"
                                ? "badge-error"
                                : "badge-warning"
                            } badge-lg`}
                          >
                            {bid.status || "pending"}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;