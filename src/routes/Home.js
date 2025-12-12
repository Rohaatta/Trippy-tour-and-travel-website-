import Destination from "../Component/Destination";
import Footer from "../Component/footer";
import Hero from "../Component/Hero";
import Navbar from "../Component/Navbar";
import Trip from "../Component/trip";

function Home() {
  return (
    <>
      <Navbar />
      <Hero
        cName="hero"
        heroimg="https://hips.hearstapps.com/hmg-prod/images/dw-burnett-alaska-roughs226-1539799400.jpg?resize=1400:*"
        title="Your Jounery Your Story"
        text="Choose your favorite destination."
        buttonText="Travel Plan"
        url="/"
        btnClass="Show"
      />
      <Destination />
      <Trip />
      <Footer />
    </>
  );
}
export default Home;
