import './Hero.css';

const Hero = () => {
    return (
        <header id="inicio" className="hero">
            <div className="hero-content">
                <h1>Los mejores helados artesanales de la ciudad</h1>
                <p>
                    Hechos cada día con fruta fresca, leche natural y mucho cariño.
                    ¡Ven a probar nuestros más de 20 sabores!
                </p>
                <a href="#nosotros" className="hero-btn">Conoce nuestra historia</a>
            </div>
        </header>
    );
};

export default Hero;