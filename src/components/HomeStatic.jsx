// HomeStatic.jsx
// Componente de apoyo para mostrar las pizzas desde el archivo local pizzas.js.
// No reemplaza al Home.jsx del Hito 4, solo sirve para comparar API vs datos locales.

import React from "react";

import Header from "./Header.jsx";
import CardPizza from "./CardPizza.jsx";

import { pizzas } from "../assets/js/pizzas.js";

const HomeStatic = () => {
    return (
        <main className="main-content">
            <Header />

            <section className="container pizza-section">
                <div className="alert alert-secondary mt-3" role="alert">
                    Mostrando pizzas desde archivo local <strong>pizzas.js</strong>.
                </div>

                <div className="cards-container">
                    {pizzas.map((pizza) => (
                        <CardPizza
                            key={pizza.id}
                            name={pizza.name}
                            price={pizza.price}
                            ingredients={pizza.ingredients}
                            img={pizza.img}
                        />
                    ))}
                </div>
            </section>
        </main>
    );
};

export default HomeStatic;