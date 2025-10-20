import React, { Suspense, lazy } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import GlobalLayout from "@/layouts/GlobalLayout";
import { CartProvider } from "@/hooks/CartContext";
import AppMDXProvider from "@/providers/MDXProvider";

const SampleCart = lazy(() => import("@/samples/SampleCart"));
const SampleHome = lazy(() => import("@/samples/SampleHome"));
const SampleStore = lazy(() => import("./samples/SampleStore"));
const SampleProductDetail = lazy(() => import("./samples/SampleProductDetail"));
const SampleProductList = lazy(() => import("./samples/SampleProductList"));

import Home from "@/pages/Home";
import DocBySlug from "@/pages/DocBySlug";

import AuthJoin from "@/pages/AuthJoin";
import AuthLogin from "@/pages/AuthLogin";
// 상품
import ProductList from "@/pages/ProductList";
import ProductDetail from "@/pages/ProductDetail";
// 주문
import ShoppingCart from "@/pages/ShoppingCart";
import ShoppingOrder from "@/pages/ShoppingOrder";
// 매장 찾기
import Store from "@/pages/Store";
// 404 페이지
import NotFound from "@/pages/NotFound";

// BrowserRouter + Routes + Router --> createBrowserRouter 한 번에!
const router = createBrowserRouter([
  {
    path: "docs",
    children: [
      { index: true, element: <DocBySlug slug="Intro" /> },
      { path: "*", element: <DocBySlug /> },
    ],
  },
  {
    path: "/",
    element: <GlobalLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "products/detail/:id", element: <ProductDetail /> },
      { path: "products/:category", element: <ProductList /> },
      { path: "shopping/cart", element: <ShoppingCart /> },
      { path: "shopping/order", element: <ShoppingOrder /> },
      { path: "login", element: <AuthLogin /> },
      { path: "join", element: <AuthJoin /> },
      { path: "store", element: <Store /> },

      { path: "sample-product-detail", element: <SampleProductDetail /> },
      { path: "sample-product-list", element: <SampleProductList /> },
      { path: "sample-store", element: <SampleStore /> },
      { path: "sample-cart", element: <SampleCart /> },
      { path: "sample-home", element: <SampleHome /> },

      { path: "*", element: <NotFound /> },
    ],
  },
]);

function NowLoading() {
  return (
    <div className="flex items-center justify-center min-h-screen w-full">
      <div>로딩 중...</div>
    </div>
  );
}

function App() {
  return (
    <div>
      <AppMDXProvider>
        <CartProvider>
          <Suspense fallback={<NowLoading />}>
            <RouterProvider router={router} />
          </Suspense>
        </CartProvider>
      </AppMDXProvider>
    </div>
  );
}

export default App;
