// Home.jsx contiene el Header y las tarjetas de pizzas.
// En el Hito 4, las tarjetas se generan dinámicamente desde la API.

// Importamos React, useState y useEffect.
// useState permite guardar las pizzas recibidas desde la API.
// useEffect permite consumir la API cuando el componente se monta.
import React, { useEffect, useState } from "react";

// Importamos los componentes.
import Header from "./Header.jsx";
import CardPizza from "./CardPizza.jsx";

const Home = () => {
    // Endpoint que entrega el listado completo de pizzas desde la API.
    const urlPizzas =
        "https://desafiolatam.sinapsolabs.cl/react_04_backend/api/pizzas";

    // Estado para guardar las pizzas obtenidas desde la API.
    // Se usa el nombre pizzasApi para evitar confusión con el archivo pizzas.js del Hito 3.
    const [pizzasApi, setPizzasApi] = useState([]);

    // Estado para controlar mensaje de carga.
    const [cargando, setCargando] = useState(true);

    // Estado para controlar errores.
    const [error, setError] = useState("");

    // useEffect se ejecuta una vez cuando el componente se monta.
    // Aquí consumimos la API usando fetch.
    useEffect(() => {
        const obtenerPizzas = async () => {
            try {
                // Realizamos la petición GET al endpoint de pizzas.
                const respuesta = await fetch(urlPizzas);

                // Validamos que la respuesta HTTP sea correcta.
                if (!respuesta.ok) {
                    throw new Error("No se pudo obtener el listado de pizzas.");
                }

                // Convertimos la respuesta a JSON.
                const data = await respuesta.json();

                // Guardamos el array de pizzas en el estado.
                setPizzasApi(data);
            } catch (error) {
                // Si ocurre un error, mostramos un mensaje en pantalla.
                setError("Error al cargar las pizzas desde la API.");
            } finally {
                // Terminamos el estado de carga.
                setCargando(false);
            }
        };

        obtenerPizzas();
    }, []);

    return (
        <main className="main-content">
            <Header />

            <section className="container pizza-section">
                {/* Mensaje mientras se cargan las pizzas desde la API */}
                {cargando && (
                    <p className="text-center mt-4">
                        Cargando pizzas desde la API...
                    </p>
                )}

                {/* Mensaje si ocurre un error al consumir la API */}
                {error !== "" && (
                    <div className="alert alert-danger mt-4" role="alert">
                        {error}
                    </div>
                )}

                {/* Renderización dinámica de pizzas obtenidas desde la API */}
                {!cargando && error === "" && (
                    <div className="cards-container">
                        {pizzasApi.map((pizza) => (
                            <CardPizza
                                key={pizza.id}
                                name={pizza.name}
                                price={pizza.price}
                                ingredients={pizza.ingredients}
                                img={pizza.img}
                            />
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
};

export default Home;