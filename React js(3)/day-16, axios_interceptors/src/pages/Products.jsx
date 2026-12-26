import axios from 'axios';
import React, { useEffect, useState } from 'react'
import ProductCard from '../components/ProdcutsCard';

const Products = () => {

  const [productsData, setProductsData] = useState([]);

  const getProductsData = async () => {
    try {
      const res = await axios.get('https://fakestoreapi.com/products');
      console.log(res.data);
      
      setProductsData(res.data);
    } catch (error) {
      console.error('Error fetching products data:', error);
    }
  };

  useEffect(() => {
    getProductsData();
  }, []);

  return (
    <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {productsData.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
  )
}

export default Products
