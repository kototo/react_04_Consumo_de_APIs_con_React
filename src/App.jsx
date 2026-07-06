// App.jsx
// Componente principal de la aplicación.
// Mantiene la navegación simple por estado: home, login, register y pizza.
// El carrito se muestra flotante solo cuando se presiona el botón Total.

// Importamos React para que JSX pueda ser interpretado correctamente.
import React, { useState } from "react";

import Navbar from './components/Navbar.jsx';
import HomeStatic from "./components/HomeStatic.jsx"; // Home con pizzas estaticas ejersicio 03
import Footer from './components/Footer.jsx';

// Componente del Hito 4.
import Home from "./components/Home.jsx";   // Home con las pizzas llamadas por API ejersicio 04
import Pizza from "./components/Pizza.jsx"; // Se usará para mostrar el detalle de una pizza consumida desde la API.

// Componentes del Hito 2. No se eliminan porque se usarán en hitos futuros.
import Login from "./components/Login.jsx";
import Register from "./components/Register.jsx";

// Componente del hito 3
import Cart from "./components/Cart.jsx";



function App() {
    // Valores posibles: "homeApi", "homeStatic", "login", "register", "pizza".
    const [vista, setVista] = useState("homeApi");

    // Controla si el carrito flotante está abierto o cerrado.
    const [mostrarCarrito, setMostrarCarrito] = useState(false);

    return (
        <>
            <Navbar
                cambiarVista={setVista}
                abrirCarrito={() => setMostrarCarrito(true)}
            />

            {/* Vista principal del Hito 4: Home consume pizzas desde API */}
            {vista === "homeApi" && <Home />}

            {/* Vista principal del Hito 3: Home consume pizzas desde json */}
            {vista === "homeStatic" && <HomeStatic />}

            {/* Vista de detalle del Hito 4: Pizza consume una pizza por id fijo */}
            {vista === "pizza" && <Pizza />}

            {/* Vistas del Hito 2 */}
            {vista === "login" && <Login />}
            {vista === "register" && <Register />}


            {/* Carrito flotante del Hito 3 */}
            {mostrarCarrito && (
                <div className="cart-overlay">
                    <div className="cart-modal">
                        <button
                            type="button"
                            className="cart-close"
                            onClick={() => setMostrarCarrito(false)}
                        >
                            ×
                        </button>

                        <Cart />
                    </div>
                </div>
            )}

            <Footer />
        </>
    );
}

export default App;
