import Header from '../components/Header';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import About from '../components/About';
import Process from '../components/Process';
import Impact from '../components/Impact';
import Testimonial from '../components/Testimonial';
import Register from '../components/Register';
import Contact from '../components/Contact';

const Home = () => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Process />
        <Impact />
        <Testimonial />
        <Register />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default Home;
