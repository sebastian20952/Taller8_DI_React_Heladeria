import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Footer from "./components/Footer/Footer";

const App = () => {
    return (
      <div className="app-container">
        <Navbar />
        <Hero />
        <About />
        <Footer />
      </div>
    );
};

export default App;