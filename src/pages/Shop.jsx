// src/pages/Shop.jsx
import '../styles/shop.css';
import ProductCard from '../components/ProductCard';

const dummyProducts = [
  {
    title: 'Wireless Headphones',
    image: 'https://via.placeholder.com/300x200',
    price: 49.99,
  },
  {
    title: 'Smart Watch',
    image: 'https://via.placeholder.com/300x200',
    price: 79.99,
  },
  {
    title: 'Bluetooth Speaker',
    image: 'https://via.placeholder.com/300x200',
    price: 39.99,
  },
  {
    title: 'Fitness Tracker',
    image: 'https://via.placeholder.com/300x200',
    price: 59.99,
  },
];

function Shop() {
  return (
    <div className="shop-page p-4">
      <h2 className="mb-4">Our Products</h2>
      <div className="row g-4">
        {dummyProducts.map((product, index) => (
          <div className="col-sm-6 col-md-4 col-lg-3" key={index}>
            <ProductCard {...product} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Shop;
