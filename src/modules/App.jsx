import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useLocation } from "react-router-dom";

import Header from "./Header/Header";
import Navigation from "../pages/Navigation";
import Footer from "./Footer/Footer";

import { getCurrent } from "../redux/auth/auth-thunks";

import { selectToken } from "../redux/auth/auth-selectors";

function App() {
  const token = useSelector(selectToken);
  const dispatch = useDispatch();
  const location = useLocation();

  useEffect(()=> {
    if(token) {
      dispatch(getCurrent());
    }
  }, [dispatch]);

  // Показуємо Header тільки для admin сторінок
  const showHeader = ['/dashboard', '/categories', '/products', '/orders', '/customers', '/admins'].includes(location.pathname);

  return (
    <>
      {showHeader && <Header />}
      <main >
        <Navigation />
      </main>
      <Footer />
    </>
  );
}

export default App;
