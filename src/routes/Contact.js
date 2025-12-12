import Footer from "../Component/footer";
import Hero from "../Component/Hero";
import Navbar from "../Component/Navbar";
import Contactform from "./contactform";

function Contact() {
  return (
    <>
      <Navbar />
      <Hero
        cName="hero-mid"
        heroimg="https://images.pexels.com/photos/1271619/pexels-photo-1271619.jpeg?auto=compress&cs=tinysrgb&w=600"
        title="Contact"
      />
      <Contactform />
      <Footer />
    </>
  );
}
export default Contact;
