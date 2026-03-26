// Importieren der benötigten Module und Komponenten aus React und React Router
import { FC } from "react";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { BsSearch } from "react-icons/bs";
import { useAppSelector, useAppDispatch } from "../redux/hooks";
import { setCartState } from "../redux/features/cartSlice";
import { updateModal } from "../redux/features/authSlice";
import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { FaUser } from "react-icons/fa";
import CustomPopup from "./CustomPopup";

// Definieren der "Navbar" Komponente
const Navbar: FC = () => {
  // Verwenden des "useAppDispatch" Hooks, um eine Dispatch-Funktion zu erhalten
  const dispatch = useAppDispatch();

  // Auswählen der Anzahl der Produkte im Warenkorb aus dem Redux-Store
  const cartCount = useAppSelector(
      (state) => state.cartReducer.cartItems.length
  );

  // Auswählen des Benutzernamens aus dem Redux-Store
  const username = useAppSelector((state) => state.authReducer.username);

  // Benutzerdefiniertes Hook für Authentifizierung
  const { requireAuth } = useAuth();

  // Funktion zum Anzeigen des Warenkorbs
  const showCart = () => {
    // Erforderliche Authentifizierung, um den Warenkorb anzuzeigen
    requireAuth(() => dispatch(setCartState(true)));
  };

  // Rendern der Navbar-Komponente
  return (
      // Container für die Navbar mit Hintergrundfarbe, festem oberen Rand und Schatten
      <div className="py-4 bg-white top-0 sticky z-10 shadow-lg font-karla">
        {/* Container für den Inhalt der Navbar mit maximalem Container und Padding */}
        <div className="container mx-auto px-4">
          {/* Flex-Container für die Anordnung der Navbar-Inhalte */}
          <div className="flex justify-between items-center">
            {/* Link zum Hauptlogo */}
            <Link to="/" className="text-4xl font-bold" data-test="main-logo">
              Shopify
            </Link>
            {/* Container für die Suchleiste (nur auf großen Bildschirmen sichtbar) */}
            <div className="lg:flex hidden w-full max-w-[500px]">
              {/* Eingabefeld für die Produktsuche */}
              <input
                  type="text"
                  placeholder="Search for a product..."
                  className="border-2 border-blue-500 px-6 py-2 w-full"
              />
              {/* Icon für die Produktsuche */}
              <div className="bg-blue-500 text-white text-[26px] grid place-items-center px-4">
                <BsSearch />
              </div>
            </div>
            {/* Container für die Navigationslinks und Benutzerinformationen */}
            <div className="flex gap-4 md:gap-8 items-center">
              {/* Link zu den Produkten */}
              <Link
                  to="/products"
                  className="text-xl font-bold"
                  data-test="main-products"
              >
                Products
              </Link>
              {/* Container für das Benutzeravatar oder das Anmelde-Link */}
              <div className="flex items-center gap-2">
                {/* Benutzeravatar oder Standardavatar */}
                {username !== "" ? (
                    <img
                        src="https://robohash.org/Terry.png?set=set4"
                        alt="avatar"
                        className="w-6"
                    />
                ) : (
                    <FaUser className="text-gray-500 text-2xl" />
                )}
                {/* Anmelde-Link oder Benutzerpopup */}
                <div className="text-gray-500 text-2xl">
                  {username !== "" ? (
                      <CustomPopup />
                  ) : (
                      <span
                          className="cursor-pointer hover:opacity-85"
                          onClick={() => dispatch(updateModal(true))}
                          data-test="login-btn"
                      >
                    Login
                  </span>
                  )}
                </div>
              </div>
              {/* Warenkorb-Icon mit Anzahl der Produkte im Warenkorb */}
              <div
                  className="text-gray-500 text-[32px] relative hover:cursor-pointer hover:opacity-80"
                  onClick={showCart}
                  data-test="cart-btn"
              >
                <AiOutlineShoppingCart />
                {/* Anzeige der Anzahl der Produkte im Warenkorb */}
                <div
                    className="absolute top-[-15px] right-[-10px] bg-red-600 w-[25px] h-[25px] rounded-full text-white text-[14px] grid place-items-center"
                    data-test="cart-item-count"
                >
                  {cartCount}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
  );
};

export default Navbar; // Exportieren der Navbar-Komponente
