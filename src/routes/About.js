import Hero from "../Component/Hero";
import Navbar from "../Component/Navbar";
import Footer from "../Component/footer";
import Aboutus from "../Component/aboutus";
function About() {
  return (
    <>
      <Navbar />
      <Hero
        cName="hero-mid"
        heroimg="https://www.imusafir.pk/blog/wp-content/uploads/2024/03/Deosai-plains-17-1.jpg"
        title="About"
      />
      <Aboutus />
      <Footer />
    </>
  );
}
export default About;
