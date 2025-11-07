import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import {
  createBrowserRouter,
  RouterProvider,
} from 'react-router-dom';
import RootLayout from './Layouts/RootLayout.jsx';
import Home from './Components/Home.jsx';
import AllProducts from './Components/AllProducts.jsx';
import Register from './Components/Register.jsx';
import MyProducts from './Components/MyProducts.jsx';
import MyBids from './Components/MyBids.jsx';
import AuthProvider from './Contexts/AuthProvider.jsx';
import ProductDetails from './Components/ProductDetails.jsx';
import AddProduct from './Components/AddProduct.jsx';
import PrivateRoute from './Routes/PrivateRoute.jsx';
import UpdateProduct from './Components/UpdateProduct.jsx';
import MyDownloads from './Components/MyDownloads.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      {
        path: "allProducts",
        element: <AllProducts />,
        loader: () => fetch("http://localhost:3000/products"),
      },
      { path: "register", element: <Register /> },
      { path: "myProducts", element: <MyProducts /> },
      { path: "myBids", element: <MyBids /> },
      {
        path: "addProduct",
        element: (
          <PrivateRoute>
            <AddProduct />
          </PrivateRoute>
        ),
      },
      {
        path: "/productDetails/:id",
        element: (
          <PrivateRoute>
            <ProductDetails />
          </PrivateRoute>
        )
      },
      {
        path: "/myProducts",
        element: (
          <PrivateRoute>
            <MyProducts />
          </PrivateRoute>
        )
      },
      {
        path: "/my-downloads",
        element: (
          <PrivateRoute>
            <MyDownloads/>
          </PrivateRoute>
        )
      },
      {
        path: "updateProduct/:id",
        element: (
          <PrivateRoute>
            <UpdateProduct />
          </PrivateRoute>
        ),
        loader: ({ params }) =>
          fetch(`http://localhost:3000/products/${params.id}`),
      },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);
