import "./tripstyles.css";
import TripData from "./tripdata";
function Trip() {
  return (
    <div className="trip">
      <h1>Recent Trips</h1>
      <p>You can discover unique destinations using Google Maps.</p>
      <div className="tripcard">
        <TripData
          image={
            "https://wanderon-images.gumlet.io/gallery/new/2025/02/11/places-to-visit-in-malaysia.jpg"
          }
          heading="Trip in Malaysia"
          text="Malaysia is famous for being a vibrant cultural melting pot where Malay, Chinese, and Indian traditions seamlessly blend, creating a harmonious society celebrated through numerous 
          festivals and unique customs. "
        />
        <TripData
          image={
            "https://cdn.kimkim.com/files/a/images/0b0d435f5312aaa4ac2deabb36ed3c23b3c363ba/original-90ebc1384d9012d5623e91bb03dc37aa.jpg"
          }
          heading="Trip in Indonesia"
          text="Indonesia is a vast archipelagic nation famous for its incredible natural beauty, profound cultural diversity, and unique geopolitical landscape."
        />
        <TripData
          image={
            "https://cdn.kimkim.com/files/a/images/30591c13ee9e434940a2f74ff7e8ec3594ab41e9/original-5f132d51449eeda8e2a57531c0aa490e.jpg"
          }
          heading="Trip in Thailand"
          text="Thailand is a popular and welcoming nation in the heart of Southeast Asia, often referred to as the Land of Smiles due to the hospitality of its people. It is known globally for its  rich cultural heritage, and world-class cuisine."
        />
      </div>
    </div>
  );
}
export default Trip;
