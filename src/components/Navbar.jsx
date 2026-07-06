// Navbar.jsx contiene el menú de navegación de la pizzería.
// Para el Hito 2, los botones permiten cambiar entre Home, Login y Register.
// No se usa React Router ni persistencia todavía.

import React from "react";

import { formatoMoneda } from "../utils/formatoMoneda.js";

const Navbar = ({ cambiarVista, abrirCarrito  }) => {
    // Total fijo solicitado para simular el monto del carrito.
    const total = 25000;

    // Token falso para simular que el usuario NO está logueado.
    // Cambia a true solo para probar los botones Profile y Logout.
    const token = false;

    return (
        <nav className="navbar-mamma">
            <div className="navbar-brand-area">
                <span className="navbar-title">Pizzería Mamma Mía!</span>
            </div>

            <div className="navbar-actions">
                {/* Home API siempre se muestra */}
                <button
                    className="btn btn-outline-light btn-sm"
                    type="button"
                    onClick={() => cambiarVista("homeApi")}
                >
                    <i className="fa-solid fa-cloud me-1"></i>
                    Home API
                </button>

                {/* Home Estatica siempre se muestra */}
                <button
                    className="btn btn-outline-light btn-sm"
                    type="button"
                    onClick={() => cambiarVista("homeStatic")}
                >
                    <i className="fa-solid fa-database me-1"></i>
                    Home estática
                </button>

                {/* Pizza detalle siempre se muestra */}
                <button
                    className="btn btn-outline-light btn-sm"
                    type="button"
                    onClick={() => cambiarVista("pizza")}
                >
                    <i className="fa-solid fa-pizza-slice me-1"></i>
                    Pizza detalle
                </button>

                {/* Si token es true, se muestran Profile y Logout */}
                {token ? (
                    <>
                        <button className="btn btn-outline-light btn-sm" type="button">
                            <i className="fa-solid fa-unlock me-1"></i>
                            Profile
                        </button>

                        <button className="btn btn-outline-light btn-sm" type="button">
                            <i className="fa-solid fa-lock me-1"></i>
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        {/* Si token es false, se muestran Login y Register */}
                        <button
                            className="btn btn-outline-light btn-sm"
                            type="button"
                            onClick={() => cambiarVista("login")}
                        >
                            <i className="fa-solid fa-lock me-1"></i>
                            Login
                        </button>

                        <button
                            className="btn btn-outline-light btn-sm"
                            type="button"
                            onClick={() => cambiarVista("register")}
                        >
                            <i className="fa-solid fa-user-plus me-1"></i>
                            Register
                        </button>
                    </>
                )}

                {/* Este botón ahora abre el carrito flotante */}
                <button
                    className="btn btn-outline-info btn-sm"
                    type="button"
                    onClick={abrirCarrito}
                >
                    <i className="fa-solid fa-cart-shopping me-1"></i>
                    Total: ${formatoMoneda(total)}
                </button>
            </div>
        </nav>
    );
};

export default Navbar;