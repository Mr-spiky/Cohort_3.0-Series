import React from 'react'
import axios from 'axios';
import { useState , useContext , useEffect} from 'react';
import { Mystore } from '../context/Mystore.jsx';
import ProductsCard from '../components/ProductsCard.jsx';

const Home = () => {
    let {setProductsData , productsData} = useContext(Mystore);

    let getProductsData = async () => {
         try {
            let res = await axios.get("https://fakestoreapi.com/products");
            setProductsData(res.data);      
            console.log(res.data);
         } catch (error) {
            console.log("error in api" + error);
         }
    };

    useEffect(() => {
        getProductsData();

    }, []);

  return (
    <div className="grid grid-cols-4 gap-4 p-4">
      
      {
     productsData.map((product) => (
      <ProductsCard key={product.id} productsData={product} />
    
  ))}
    </div>
  )
}

export default Home
