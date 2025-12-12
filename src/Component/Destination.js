import DestinationData from "./Destinationdata";
import "./Destinationstyles.css";

const Destination = () => {
  return (
    <div className="destination">
      <h1>Popular destinations</h1>
      <p>Tours give you the opportunity to see alot, within a time frame</p>

      <DestinationData
        className="first-des"
        heading="Istanbul,Turkey"
        text="Istanbul is a city of unparalleled historical and cultural
            significance, uniquely straddling two continents—Europe and
            Asia—across the scenic Bosphorus Strait. Once the magnificent
            capital of the Roman, Byzantine, and Ottoman Empires, this vibrant
            metropolis offers a mesmerising blend of ancient history and
            bustling modern life. Visitors can explore architectural marvels
            such as the iconic Hagia Sophia, the stunning Blue Mosque with its
            intricate blue tiles, and the opulent Topkapı Palace, all located in
            the historic Sultanahmet district. The city is a sensory delight,
            from the labyrinthine and energetic Grand Bazaar and aromatic Spice
            Bazaar to the countless cafes and restaurants serving delicious
            cuisine like kebabs and Turkish delight."
        img1={
          "https://images.contentstack.io/v3/assets/blt06f605a34f1194ff/bltd4e1c33717ea9c21/64e20e43ad2e0876bf02eb12/0_-_BCC-2023-BEST-PLACES-TO-VISIT-IN-ISTANBUL-0.webp?fit=crop&disable=upscale&auto=webp&quality=60&crop=smart&width=1920&height=1080"
        }
        img2={
          "https://images.contentstack.io/v3/assets/blt06f605a34f1194ff/blt5d8d1669e8ecbe5b/66d1c4b98e14665bc4bbf4a3/iStock-1470485971-LOWRES.jpg?fit=crop&disable=upscale&auto=webp&quality=60&crop=smart&width=960&height=540"
        }
      />

      <DestinationData
        className="first-des-reverse"
        heading="Riyadh,KSA"
        text="Riyadh is the capital and largest city of the Kingdom of Saudi Arabia situated on a central plateau in the Arabian Peninsula. 
        The name Riyadh means the gardens reflecting its history as a fertile oasis town that was once surrounded by wells and lush vegetation. Following the mid-20th-century oil boom the city experienced dramatic and 
        rapid modernization transforming it from a modest historical center into a sprawling vibrant metropolis and the nation's primary hub for administration finance and culture."
        img1={
          "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Riyadh_Skyline.jpg/500px-Riyadh_Skyline.jpg"
        }
        img2={
          "https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/KAFD_January_2025.jpg/250px-KAFD_January_2025.jpg"
        }
      />
    </div>
  );
};
export default Destination;
