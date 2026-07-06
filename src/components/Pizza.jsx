// Pizza.jsx
// Componente solicitado en el Hito 4.
// Consume la API de una pizza específica y muestra su información.
// Se reutilizan los estilos existentes de CardPizza definidos en styles.css.

// Importamos React, useEffect y useState.
// useEffect permite consumir la API cuando el componente se monta.
// useState permite guardar la pizza, el estado de carga y el estado de error.
import React, { useEffect, useState } from "react";

// Importamos la función utilitaria para formatear precios.
import { formatoMoneda } from "../utils/formatoMoneda.js";

const Pizza = () => {
    // Endpoint de la API para obtener una pizza específica.
    // En este hito el id queda fijo en p001.
    const urlPizza =
        "https://desafiolatam.sinapsolabs.cl/react_04_backend/api/pizzas/p001";

    // Estado donde se guarda la pizza obtenida desde la API.
    const [pizza, setPizza] = useState(null);

    // Estado para mostrar mensaje mientras se carga la información.
    const [cargando, setCargando] = useState(true);

    // Estado para mostrar mensaje si ocurre un error.
    const [error, setError] = useState("");

    // useEffect se ejecuta una sola vez cuando el componente se monta.
    // Aquí se consume la API usando fetch.
    useEffect(() => {
        const obtenerPizza = async () => {
            try {
                // Realizamos la petición GET a la API.
                const respuesta = await fetch(urlPizza);

                // Validamos que la respuesta HTTP sea correcta.
                if (!respuesta.ok) {
                    throw new Error("No se pudo obtener la pizza desde la API.");
                }

                // Convertimos la respuesta a JSON.
                const data = await respuesta.json();

                // Guardamos la pizza en el estado.
                setPizza(data);
            } catch (error) {
                // Si ocurre un error, guardamos un mensaje para mostrarlo.
                setError("Error al cargar la información de la pizza.");
            } finally {
                // Finalizamos el estado de carga.
                setCargando(false);
            }
        };

        obtenerPizza();
    }, []);

    // Mensaje mientras se carga la pizza.
    if (cargando) {
        return (
            <main className="main-content">
                <section className="container pizza-section">
                    <p className="text-center mt-4">Cargando pizza...</p>
                </section>
            </main>
        );
    }

    // Mensaje si ocurre un error.
    if (error !== "") {
        return (
            <main className="main-content">
                <section className="container pizza-section">
                    <div className="alert alert-danger mt-4" role="alert">
                        {error}
                    </div>
                </section>
            </main>
        );
    }

    // Mensaje si no existe información de la pizza.
    if (!pizza) {
        return (
            <main className="main-content">
                <section className="container pizza-section">
                    <div className="alert alert-warning mt-4" role="alert">
                        No se encontró información de la pizza.
                    </div>
                </section>
            </main>
        );
    }

    return (
        <main className="main-content">
            <section className="container pizza-section">
                {/*
                    Usamos cards-container para centrar la tarjeta,
                    igual que en Home.jsx.
                */}
                <div className="cards-container">
                    {/*
                        Reutilizamos pizza-card, pizza-img y pizza-card-body,
                        que ya existen en styles.css.
                    */}
                    <article className="card pizza-card">
                        {/* Imagen controlada por la clase pizza-img */}
                        <img
                            src={pizza.img}
                            className="card-img-top pizza-img"
                            alt={`Pizza ${pizza.name}`}
                        />

                        <div className="card-body pizza-card-body">
                            {/* Nombre de la pizza */}
                            <h2 className="pizza-title">Pizza {pizza.name}</h2>

                            <hr />

                            {/* Descripción de la pizza */}
                            <p className="card-text">
                                {pizza.desc}
                            </p>

                            <hr />

                            {/* Ingredientes */}
                            <div className="ingredients-box">
                                <p className="ingredients-title">
                                    Ingredientes:
                                </p>

                                <ul className="ingredients-list">
                                    {pizza.ingredients.map((ingrediente, index) => (
                                        <li key={index}>
                                            <i className="fa-solid fa-pizza-slice me-1"></i>
                                            {ingrediente}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <hr />

                            {/* Precio usando la clase existente pizza-price */}
                            <p className="pizza-price">
                                Precio: ${formatoMoneda(pizza.price)}
                            </p>

                            {/* Botón sin funcionalidad por ahora */}
                            <div className="pizza-buttons">
                                <button className="btn btn-dark btn-sm" type="button">
                                    Añadir
                                    <i className="fa-solid fa-cart-shopping ms-1"></i>
                                </button>
                            </div>
                        </div>
                    </article>
                </div>
            </section>
        </main>
    );
};

export default Pizza;