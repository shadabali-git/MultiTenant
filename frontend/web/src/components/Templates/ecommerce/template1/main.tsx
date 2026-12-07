"use client";
import { StoreProvider, useStore } from "./store";
import Announcement from "./Announcement";
import Header from "./Header";
import CartDrawer from "./CartDrawer";
import Footer from "./Footer";
import Home from "./Home";
import Shop from "./Shop";
import Product from "./Product";
import Cart from "./Cart";
import Checkout from "./Checkout";
import Success from "./Success";
import Auth from "./Auth";
import Wishlist from "./Wishlist";

function Pages() {
  const { route } = useStore();
  switch (route.page) {
    case "shop": return <Shop />;
    case "product": return <Product key={route.id} />;
    case "cart": return <Cart />;
    case "checkout": return <Checkout />;
    case "success": return <Success />;
    case "auth": return <Auth key={route.mode} />;
    case "wishlist": return <Wishlist />;
    default: return <Home />;
  }
}

export default function Main() {
  return (
    <StoreProvider>
      <Announcement />
      <Header />
      <main><Pages /></main>
      <Footer />
      <CartDrawer />
    </StoreProvider>
  );
}
