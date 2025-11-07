import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../Contexts/AuthContext';
import Product from './Product';

const MyDownloads = () => {
      const { user } = useContext(AuthContext);
        const [products, setProducts] = useState([]);
        const [loading, setLoading] = useState(true);

         useEffect(() => {
          const fetchProducts = async () => {
            if (!user?.email) return;
        
            const token = await user.getIdToken(); // ✅ proper Firebase token
            const res = await fetch(`http://localhost:3000/my-downloads?email=${user.email}`, {
              headers: { authorization: `Bearer ${token}` },
            });
            const data = await res.json();
            setProducts(data.result || []);
            setLoading(false);
          };
        
          fetchProducts().catch(console.error);
        }, [user]);
        
        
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
        
    return (
         <div className="container mx-auto px-4 py-8 sm:py-12 md:py-16">
                  <h2 className='text-3xl sm:text-4xl md:text-5xl text-center font-bold mb-8 sm:mb-10 md:mb-12'>
                      My <span className='text-primary'>Downloads</span>
                  </h2>
                  <div className='grid gap-4 sm:gap-5 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
                       {
                          products.map(product => <Product key={product._id} product={product} ></Product>)
                       }
                  </div>
              </div>
    );
};

export default MyDownloads;