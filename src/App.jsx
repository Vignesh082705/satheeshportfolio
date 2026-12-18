import Header from './Components/Header';
import Intro from './Components/Intro';
import About from './Components/About'; 
import Services from './Components/Services';
import Contact from './Components/Contact';
import Footer from './Components/Footer';
import Experience from './Components/Experience';
import Skills from './Components/Skills';
import MyWorks from "./Components/MyWorks";

function App() {

  return (
    <div className=' bg-gray-900'>
      <Header/>
      <Intro/>
      <About/>
      <Experience/>
      <Skills/>
      <Services/>
      <MyWorks />
      <Contact/>
      <Footer />
  </div>
  );
};

export default App;
