import Header from "./components/Header";
import Hero from "./components/HeroSection";
import Footer from "./components/Footer";
import About from "./components/About";
import Featured from "./components/Featured";
import "./App.css"
import Download from "./components/Download";
import InfoBanner from "./components/InfoBanner";

function App() {
  return(
    <>
      <Header/>
      <Hero/>
      <Featured/>
      <About/>
      <InfoBanner/>
      <Download/>
      <Footer/>

    </>
  )
}

export default App;