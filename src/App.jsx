import { ProductCard } from "./mycomponents/Product-Card";

function App() {
  const products = [
    {
      id: 1,
      name: "Wireless Earbuds",
      price: 1999,
      quantity: 50,
      category: "Electronics",
      description:
        "Noise-cancelling wireless earbuds with long battery life and touch controls.",
      image: "/WirelessEarbuds.png",
    },
    {
      id: 2,
      name: "Smartwatch Pro",
      price: 4999,
      quantity: 30,
      category: "Electronics",
      description:
        "Feature-packed smartwatch with heart rate monitor, GPS, and customizable watch faces.",
      image: "/Smartwatch Pro.png",
    },
    {
      id: 3,
      name: "Gaming Laptop",
      price: 95000,
      quantity: 10,
      category: "Computers",
      description:
        "High-performance gaming laptop with 8GB GPU, Intel i9, and SSD 1TB.",
      image: "/Gaming Laptop.png",
    },
    {
      id: 4,
      name: "Leather Wallet",
      price: 1200,
      quantity: 80,
      category: "Accessories",
      description:
        "Genuine leather slim wallet with multiple card slots and coin pocket.",
      image: "Leather Wallet.png",
    },
    {
      id: 5,
      name: "Bluetooth Speaker",
      price: 3500,
      quantity: 40,
      category: "Electronics",
      description:
        "Portable waterproof Bluetooth speaker with deep bass and 10-hour playback.",
      image: "Bluetooth Speaker.png",
    },
    {
      id: 6,
      name: "Office Chair",
      price: 7800,
      quantity: 15,
      category: "Furniture",
      description:
        "Ergonomic office chair to relax your seat with cushioning for joint support.",
      image: "Office Chair.png",
    },
    {
      id: 7,
      name: "Skincare Set",
      price: 2500,
      quantity: 25,
      category: "Beauty",
      description:
        "Premium skincare set with cleanser, toner, moisturizer and face manual ingredients.",
      image: "Skincare Set.png",
    },
    {
      id: 8,
      name: "Wireless Charger",
      price: 1800,
      quantity: 35,
      category: "Electronics",
      description:
        "Fast wireless charging pad compatible with all enabled phones.",
      image: "Wireless Charger.png",
    },
    {
      id: 9,
      name: "School Backpack",
      price: 2200,
      quantity: 45,
      category: "Accessories",
      description:
        "Durable water-resistant backpack with multiple compartments for school use.",
      image: "School Backpack.png",
    },
    {
      id: 10,
      name: "Wireless Router",
      price: 4000,
      quantity: 20,
      category: "Electronics",
      description:
        "High-speed wireless router WiFi 6. Stream 4K and 8K on 10+ devices.",
      image: "Wireless Router.png",
    },
  ];

  return (
    <div>
      <h1 style={{ textAlign: "center", margin: "20px 0" }}>🛒 Product List</h1>

      {/* Responsive Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "35px",
          padding: "50px 60px",
          background: "#f8fafc",
        }}
      >
        {products.map((item) => (
          <ProductCard key={item.id} cardData={item} />
        ))}
      </div>
    </div>
  );
}

export default App;
