import axios from 'axios';
import {useEffect, useState} from 'react';
import { Header } from '../../components/Header';  
import { ProductsGrid } from './ProductsGrid';
import './HomePage.css';

export  function HomePage ({cart, loadCart}) {
//for using API response data to generate HTML
   const [products, setProducts ] = useState( [] ); //after we get data from backend, we save it here on the state

   useEffect ( ()=>{ 
//using get protocol to fetch data from the API
    const getHomeData = async () => {
        const response = await axios.get('http://localhost:3000/api/products'); //async code -> doesn't finish right away
        setProducts(response.data); 
    };      

    //run the function 
    getHomeData();
    },[]);



    return (
    <>
        <title>Home</title>

        <Header cart={cart}/>

        <div className="home-page">
            <ProductsGrid products={products} loadCart={loadCart}/>
        </div>
    </>
    );
    
}