import Filter from "./component/Filter";
import ProductCard from "./component/ProductCard";
import SortByMenu from "./component/SortByMenu";
import image from "./assets/images/image.jpg"; // Make sure this path is correct
import image1 from "./assets/images/image1.jpg"; 
import image2 from "./assets/images/image2.jpg"; 
import image3 from "./assets/images/image3.jpg"; 
import image4 from "./assets/images/image4.jpg"; 
import image5 from "./assets/images/image5.jpg"; 
import image6 from "./assets/images/image6.jpg"; 
import image7 from "./assets/images/image7.jpg"; 





function App() {
  // Added more product data to demonstrate the grid layout properly
  const productData = [
    {
      id: 1,
      imageUrl: image,
      rating: "4.3",
      level: 2,
      title: "Premium Smartphone- lateral phone",
      minOrder: 10,
      price: "₹10k-₹26k",
      location: "Delhi",
      sellerExperience: 8,
    },
    {
      id: 2,
      imageUrl: image1,
      rating: "4.8",
      level: 1,
      title: "Pro Smartwatch",
      minOrder: 5,
      price: "₹8k-₹15k",
      location: "Mumbai",
      sellerExperience: 5,
    },
    {
      id: 3,
      imageUrl: image2,
      rating: "4.5",
      level: 3,
      title: "Wireless Headphones",
      minOrder: 20,
      price: "₹5k-₹9.5k",
      location: "Bangalore",
      sellerExperience: 10,
    },
    {
      id: 4,
      imageUrl: image3,
      rating: "4.1",
      level: 2,
      title: "Ultra-Slim Laptop",
      minOrder: 2,
      price: "₹55k-₹70k",
      location: "Delhi",
      sellerExperience: 6,
    },
    {
      id: 5,
      imageUrl: image4,
      rating: "4.6",
      level: 1,
      title: "4K UHD Smart TV",
      minOrder: 3,
      price: "₹30k-₹45k",
      location: "Chennai",
      sellerExperience: 9,
    },
    {
      id: 6,
      imageUrl: image5,
      rating: "4.6",
      level: 1,
      title: "4K UHD Smart TV",
      minOrder: 3,
      price: "₹30k-₹45k",
      location: "Chennai",
      sellerExperience: 9,
    },
    {
      id: 7,
      imageUrl: image6,
      rating: "4.6",
      level: 1,
      title: "4K UHD Smart TV",
      minOrder: 3,
      price: "₹30k-₹45k",
      location: "Chennai",
      sellerExperience: 9,
    },
    {
      id: 8,
      imageUrl: image7,
      rating: "4.6",
      level: 1,
      title: "4K UHD Smart TV",
      minOrder: 3,
      price: "₹30k-₹45k",
      location: "Chennai",
      sellerExperience: 9,
    },
    {
      id: 9,
      imageUrl: image1,
      rating: "4.6",
      level: 1,
      title: "4K UHD Smart TV",
      minOrder: 3,
      price: "₹30k-₹45k",
      location: "Chennai",
      sellerExperience: 9,
    },
    {
      id: 10,
      imageUrl: image3,
      rating: "4.6",
      level: 1,
      title: "4K UHD Smart TV",
      minOrder: 3,
      price: "₹30k-₹45k",
      location: "Chennai",
      sellerExperience: 9,
    },
    {
      id: 11,
      imageUrl: image5,
      rating: "4.3",
      level: 2,
      title: "Premium Smartphone- lateral phone",
      minOrder: 10,
      price: "₹10k-₹26k",
      location: "Delhi",
      sellerExperience: 8,
    },
    {
      id: 12,
      imageUrl: image4,
      rating: "4.3",
      level: 2,
      title: "Premium Smartphone- lateral phone",
      minOrder: 10,
      price: "₹10k-₹26k",
      location: "Delhi",
      sellerExperience: 8,
    },
    {
      id: 13,
      imageUrl: image2,
      rating: "4.3",
      level: 2,
      title: "Premium Smartphone- lateral phone",
      minOrder: 10,
      price: "₹10k-₹26k",
      location: "Delhi",
      sellerExperience: 8,
    },
    {
      id: 14,
      imageUrl: image6,
      rating: "4.3",
      level: 2,
      title: "Premium Smartphone- lateral phone",
      minOrder: 10,
      price: "₹10k-₹26k",
      location: "Delhi",
      sellerExperience: 8,
    },
    {
      id: 15,
      imageUrl: image7,
      rating: "4.3",
      level: 2,
      title: "Premium Smartphone- lateral phone",
      minOrder: 10,
      price: "₹10k-₹26k",
      location: "Delhi",
      sellerExperience: 8,
    },
    {
      id: 16,
      imageUrl: image4,
      rating: "4.3",
      level: 2,
      title: "Premium Smartphone- lateral phone",
      minOrder: 10,
      price: "₹10k-₹26k",
      location: "Delhi",
      sellerExperience: 8,
    },
    {
      id: 17,
      imageUrl: image3,
      rating: "4.3",
      level: 2,
      title: "Premium Smartphone- lateral phone",
      minOrder: 10,
      price: "₹10k-₹26k",
      location: "Delhi",
      sellerExperience: 8,
    },
    {
      id: 18,
      imageUrl: image6,
      rating: "4.3",
      level: 2,
      title: "Premium Smartphone- lateral phone",
      minOrder: 10,
      price: "₹10k-₹26k",
      location: "Delhi",
      sellerExperience: 8,
    },
    {
      id: 19,
      imageUrl: image5,
      rating: "4.3",
      level: 2,
      title: "Premium Smartphone- lateral phone",
      minOrder: 10,
      price: "₹10k-₹26k",
      location: "Delhi",
      sellerExperience: 8,
    },
    {
      id: 20,
      imageUrl: image7,
      rating: "4.3",
      level: 2,
      title: "Premium Smartphone- lateral phone",
      minOrder: 10,
      price: "₹10k-₹26k",
      location: "Delhi",
      sellerExperience: 8,
    },
    
  ];

  return (
    // Centered the container and set a font
    <div className="container mx-auto px-4 max-w-[1440px] bg-white text-black font-Inter">
      <div className="flex flex-row">
        {/* Left side (Sidebar) */}
        {/* Used <aside> for semantic HTML and made it a flex item */}
        <aside className="w-[250px] flex-shrink-0 border-r border-gray-200">
          <Filter />
        </aside>

        {/* Right side (Main Content) */}
        {/* Used <main> and flex-1 to make it fill the remaining space */}
        <main className="flex-1 pl-6 py-6 ">
          <div className="flex justify-between items-center ">
            <SortByMenu />
          </div>

          {/* Fully responsive grid container */}
          {/* Removed fixed width, uses responsive columns */}
          <div className="grid grid-cols-4  gap-[16px]">
            {productData.map((product) => (
              <ProductCard key={product.id} product={product} /> 
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
