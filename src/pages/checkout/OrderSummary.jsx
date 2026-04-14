import { DeliveryOptions } from "./DeliveryOptions";
import { CartItemDetails } from "./CartItemDetails";
import { DeliveryDate } from "./DeliveryDate";

export function OrderSummary({ cart, deliveryOps }) {
  return (
    <div className="order-summary">
      {deliveryOps.length > 0 &&
        cart.map((cartItem) => {
          const selectedDeliveryOps = deliveryOps.find((deliveryOps) => {
            return deliveryOps.id === cartItem.deliveryOptionId;
          });

          return (
            <>
              <div key={cartItem.productId} className="cart-item-container">
                  <DeliveryDate selectedDeliveryOps={selectedDeliveryOps}/>
                  <CartItemDetails cartItem={cartItem}/>
                  <DeliveryOptions cartItem={cartItem} deliveryOps={deliveryOps}/>
              </div>          
            </>
          );
        })}
    </div>
  );
}
