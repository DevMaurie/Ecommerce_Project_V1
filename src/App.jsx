import axios from 'axios';
import {useEffect, useState} from 'react';
import {Routes, Route} from 'react-router';
import { HomePage } from './pages/home/HomePage';
import { CheckoutPage } from './pages/checkout/CheckoutPage';
import { OrdersPage } from './pages/orders/OrdersPage';
import { TrackingPage } from './pages/TrackingPage';
import './App.css'



function App() {
//for using API response data in getting cart qty
const [cart, setCart ] = useState( [] );

//get product details
const loadCart = async() => { 
const response = await axios.get('http://localhost:3000/api/cart-items?expand=product');
setCart(response.data); }

//for displaying qty in cart 
    useEffect(() => { 

      //run function
      loadCart();
      }
      ,
      []);


  return (
    <Routes>
      < Route index element={<HomePage cart={cart} loadCart={loadCart}/>} />
      < Route path= "/checkout" element={<CheckoutPage cart={cart}  />} />
      < Route path= "/orders"  element={<OrdersPage cart={cart} />} />
      < Route path="/tracking/:orderId/:productId" element={<TrackingPage cart={cart}/>} />
    </Routes>
  )
}

export default App
