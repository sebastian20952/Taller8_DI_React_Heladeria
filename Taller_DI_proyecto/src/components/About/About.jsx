import './About.css';

const About = () => {
    return (
        <section id="nosotros" className="about">
        <h2>Sobre Nosotros</h2>
        <p>
            En <strong>Heladería EPN</strong> creemos que un buen helado
            puede alegrar cualquier día. Desde 2020 preparamos recetas tradicionales
            sin conservantes artificiales.
        </p>

        <div className="about-cards">
            <div className="card">
            <h3>Fruta Fresca</h3>
            <p>Seleccionamos ingredientes naturales directamente de productores locales.</p>
            </div>

            <div className="card">
            <h3>Sabores Únicos</h3>
            <p>Desde el clásico chocolate belga hasta maracuyá con menta.</p>
            </div>

            <div className="card">
            <h3>Opciones Veganas</h3>
            <p>Contamos con deliciosos sorbetes y helados a base de leche de almendras.</p>
            </div>
        </div>
        </section>
    );

};

export default About;