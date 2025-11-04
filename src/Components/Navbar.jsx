import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import { AuthContext } from '../Contexts/AuthContext';


const Navbar = () => {
    const { user, signOutUser } = use(AuthContext);

    const handleSignOut = () => {
        signOutUser()
            .then()
            .catch()
    }

    const links = <>
        <li><NavLink to="/">Home</NavLink></li>
        <li><NavLink to="/allProducts">All Products</NavLink></li>
        {
            user && <>
                <li><NavLink to="/myProducts">My Products</NavLink></li>
                <li><NavLink to="/myBids">My Bids</NavLink></li>
                <li><NavLink to="/addProduct">Add Product</NavLink></li>
            </>
        }
    </>

    return (
        <div className="bg-base-100 shadow-md sticky top-0 z-50">
            <div className="navbar container mx-auto px-4">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg 
                                xmlns="http://www.w3.org/2000/svg" 
                                className="h-6 w-6" 
                                fill="none" 
                                viewBox="0 0 24 24" 
                                stroke="currentColor"
                            > 
                                <path 
                                    strokeLinecap="round" 
                                    strokeLinejoin="round" 
                                    strokeWidth="2" 
                                    d="M4 6h16M4 12h8m-8 6h16" 
                                /> 
                            </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-52 p-2 shadow-lg border border-base-300">
                            {links}
                        </ul>
                    </div>
                    <Link to="/" className="btn btn-ghost text-xl sm:text-2xl font-bold hover:bg-transparent">
                        Smart<span className='text-primary'>Deals</span>
                    </Link>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1 gap-2">
                        {links}
                    </ul>
                </div>
                <div className="navbar-end gap-2 sm:gap-4">
                    {
                        user && (
                            <div className="dropdown dropdown-end">
                                <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                                    <div className="w-10 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                                        <img
                                            alt={user?.displayName || "User"}
                                            src={user?.photoURL || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80"}
                                        />
                                    </div>
                                </div>
                                <ul
                                    tabIndex={0}
                                    className="menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-52 p-2 shadow-lg border border-base-300">
                                    <li className="menu-title">
                                        <span className="text-sm font-semibold">{user?.displayName || "User"}</span>
                                        <span className="text-xs text-base-content/60">{user?.email}</span>
                                    </li>
                                    <li><Link to="/profile">Profile</Link></li>
                                    <li><Link to="/myProducts">My Products</Link></li>
                                    <li><Link to="/myBids">My Bids</Link></li>
                                    <div className="divider my-0"></div>
                                    <li><a onClick={handleSignOut} className="text-error">Sign Out</a></li>
                                </ul>
                            </div>
                        )
                    }
                    {
                        user ?
                            <button onClick={handleSignOut} className="btn btn-primary btn-sm sm:btn-md hidden sm:flex">
                                Sign Out
                            </button> :
                            <Link className="btn btn-primary btn-sm sm:btn-md" to="/register">
                                Login
                            </Link>
                    }
                </div>
            </div>
        </div>
    );
};

export default Navbar;