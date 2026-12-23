import React from 'react'
import axios from 'axios';
import { useState , useContext } from 'react';
import { Mystore } from '../context/Mystore.jsx';

const Productcard = () => {

    let { productsData, setProductsData } = useContext(Mystore);

    
    
    
  return (
    <div className="text-white">
      hey im product cart
    </div>
  )
}

export default Productcard;
