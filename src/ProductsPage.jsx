// src/pages/ProductsPage.jsx
import ProductCard from './ProductCard';

const products = [
    {
      id: 1,
      name: "Come Together T-Shirt",
      price: 45,
      image: "src\\assets\\Back_of_Ghost_Come_Together_T-Shirt.png"
    },
    {
      id: 2,
      name: "Papa decal",
      price: 18,
      image: "src\\assets\\The_Papa_Decal.png"
    },
    {
      id: 3,
      name: "Skeletá Twilight Vinyl",
      price: 42,
      image: "src\\assets\\Limited_Edition_Skelet_Twilight_Vinyl_Artist_Store_Exclusive_Variant.png"
    },
    {
      id: 4,
      name: "Divination Glow in The Dark T-Shirt",
      price: 40,
      image: "src\\assets\\Ghost_Glow_Tee.png"
    },
    {
      id: 5,
      name: "Skeletour 2025 Tour Program",
      price: 30,
      image: "src\\assets\\Tour_Program.png"
    },
    {
      id: 6,
      name: "Meliora 10 Year Anniversary Limited Edition",
      price: 32.98,
      image: "src\\assets\\Ghost_Meliora_LPMock_CB-20_7b21cb5b-67e4-46e6-b8f5-5b0b5eff5887.png"
    },
    {
      id: 7,
      name: "Grucifix Keychain",
      price: 12,
      image: "src\\assets\\GOS_Webstore_Papa5GrucifixKeychain_20250304_EJ_D1.png"
    }
  ];

const ProductsPage = () => (
  <>
    <div className='ghost-div'>
          <h1 className='ghost'>Ghost</h1>
        </div>
    <div className="products-grid">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  </>
);

export default ProductsPage;
