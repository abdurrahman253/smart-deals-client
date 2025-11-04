import React, { use } from 'react';
import Product from './Product';

const LatestProducts = ({  latestProductsPromise }) => {

    const products = use(latestProductsPromise);
    // console.log(products);



    return (
        <div className="container mx-auto px-4 py-8 sm:py-12 md:py-16">
            <h2 className='text-3xl sm:text-4xl md:text-5xl text-center font-bold mb-8 sm:mb-10 md:mb-12'>
                Recent <span className='text-primary'>Products</span>
            </h2>
            <div className='grid gap-4 sm:gap-5 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
                 {
                    products.map(product => <Product key={product._id} product={product} ></Product>)
                 }
            </div>
        </div>
    );
};

export default LatestProducts;