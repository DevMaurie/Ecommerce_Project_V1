import axios from 'axios';
import './CheckoutPage.css';
import './checkout-header.css';
import { useEffect, useState } from 'react';
import { OrderSummary } from './OrderSummary';
import { CheckoutHeader } from './CheckoutHeader';
import { PaymentSummary } from './PaymentSummary';


export function CheckoutPage ({cart}) {
    const [deliveryOps, setDeliveryOps] = useState([]);
    const [paymentSummary, setPaymentSummary] = useState (null);

    useEffect(() => {
        const getCheckOutData = async () => {
            let response = await axios.get ('http://localhost:3000/api/delivery-options?expand=estimatedDeliveryTime')
            setDeliveryOps(response.data);
        
            response = await axios.get ('http://localhost:3000/api/payment-summary')
            setPaymentSummary(response.data);
        }
        //run function
        getCheckOutData();
     },
     []);


    return (
    <>      
        <title>Checkout</title>
        
            <CheckoutHeader />

        <div className="checkout-page">
            <div className="page-title">Review your order</div>

            <div className="checkout-grid">
                <OrderSummary cart={cart} deliveryOps={deliveryOps}/>
                <PaymentSummary paymentSummary={paymentSummary}/>
            </div>
        </div>
     </>

    );
}