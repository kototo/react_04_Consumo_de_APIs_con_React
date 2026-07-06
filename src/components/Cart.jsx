// Cart.jsx
// Componente solicitado en el Hito 3.
// Simula un carrito de compras usando el array pizzaCart.

// Importamos React y useState para manejar el estado del carrito.
import React, { useState } from "react";

// Importamos el array de pizzas del carrito desde el archivo de datos.
import { pizzaCart } from "../assets/js/pizzas.js";

// Importamos la función para formatear moneda.
import { formatoMoneda } from "../utils/formatoMoneda.js";

const Cart = () => {
    // Estado inicial del carrito.
    // pizzaCart viene desde pizzas.js y simula las pizzas agregadas al carrito.
    const [carrito, setCarrito] = useState(pizzaCart);

    // Función para aumentar la cantidad de una pizza.
    const aumentarCantidad = (id) => {
        const carritoActualizado = carrito.map((pizza) => {
            if (pizza.id === id) {
                return {
                    ...pizza,
                    count: pizza.count + 1,
                };
            }

            return pizza;
        });

        setCarrito(carritoActualizado);
    };

    // Función para disminuir la cantidad de una pizza.
    // Si la cantidad llega a 0, la pizza se elimina del carrito.
    const disminuirCantidad = (id) => {
        const carritoActualizado = carrito
            .map((pizza) => {
                if (pizza.id === id) {
                    return {
                        ...pizza,
                        count: pizza.count - 1,
                    };
                }

                return pizza;
            })
            .filter((pizza) => pizza.count > 0);

        setCarrito(carritoActualizado);
    };

    // Calculamos el total del carrito.
    // Se multiplica el precio por la cantidad de cada pizza.
    const total = carrito.reduce((acumulador, pizza) => {
        return acumulador + pizza.price * pizza.count;
    }, 0);

    // Función simple para mostrar el nombre con mayúscula inicial.
    const capitalizarNombre = (nombre) => {
        return nombre.charAt(0).toUpperCase() + nombre.slice(1);
    };

    return (
        <main className="cart-page">
            <section className="cart-container">
                <h2 className="cart-title">Detalles del pedido:</h2>

                {/* Recorremos el carrito y mostramos cada pizza */}
                {carrito.map((pizza) => (
                    <div className="cart-item" key={pizza.id}>
                        <div className="cart-product">
                            <img
                                src={pizza.img}
                                alt={`Pizza ${pizza.name}`}
                                className="cart-img"
                            />

                            <span className="cart-name">
                {capitalizarNombre(pizza.name)}
              </span>
                        </div>

                        <span className="cart-price">
              ${formatoMoneda(pizza.price)}
            </span>

                        <div className="cart-actions">
                            <button
                                type="button"
                                className="btn btn-outline-danger btn-sm cart-btn"
                                onClick={() => disminuirCantidad(pizza.id)}
                            >
                                -
                            </button>

                            <span className="cart-count">{pizza.count}</span>

                            <button
                                type="button"
                                className="btn btn-outline-primary btn-sm cart-btn"
                                onClick={() => aumentarCantidad(pizza.id)}
                            >
                                +
                            </button>
                        </div>
                    </div>
                ))}

                <h2 className="cart-total">
                    Total: ${formatoMoneda(total)}
                </h2>

                <button type="button" className="btn btn-dark">
                    Pagar
                </button>
            </section>
        </main>
    );
};

export default Cart;