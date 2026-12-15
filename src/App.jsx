import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import Marquee from './components/Marquee'; 
import About from './components/About';
import Eyes from './components/Eyes';
import Featured from './components/Featured';
import Cards from './components/Cards';
import Ready from './components/Ready';
import Footer from './components/Footer';
import LocomotiveScroll from 'locomotive-scroll';


function App() {

  // Smooth scrolling is a side effect of constructing the instance.
  new LocomotiveScroll();

  return (
    <div className='w-full m-h-screen bg-[#F1F1F1] text-white'>
        <Navbar/>
        <LandingPage/>
        <Marquee/>
        <About/>
        <Eyes/>
        <Featured/>
        <Cards/>
        <Ready/>
        <Footer/>
        
    </div>
  )
}

export default App