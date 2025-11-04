import React from 'react';
import { Link } from 'react-router';

const Product = ({ product }) => {
    const { _id, title, price_min, price_max, image } = product;
    return (
        <div className="card bg-base-100 shadow-sm hover:shadow-lg transition-shadow duration-300 h-full flex flex-col">
            <figure className="px-3 pt-3 sm:px-4 sm:pt-4">
                <img
                    src={image}
                    alt={title}
                    className="rounded-xl w-full h-48 sm:h-56 md:h-64 object-cover" />
            </figure>
            <div className="card-body p-4 sm:p-6 flex-grow flex flex-col">
                <h2 className="card-title text-base sm:text-lg md:text-xl line-clamp-2">{title}</h2>
                <p className="text-sm sm:text-base font-semibold text-primary mt-2">
                    ৳{price_min.toLocaleString()} - ৳{price_max.toLocaleString()}
                </p>
                <div className="card-actions mt-auto pt-4">
                    <Link 
                        to={`/productDetails/${_id}`} 
                        className="btn btn-primary w-full text-sm sm:text-base"
                    >
                        View Details
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Product;