import Header from "./components/Header";
import Hero from "./components/Hero";
import Images from "./components/Images";
import Features from "./components/Features";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <div className="container">
        <Header />
        <Hero />
        <Images />
        <Features />
        <Footer />
      </div>
    </>
  );
}

export default App;