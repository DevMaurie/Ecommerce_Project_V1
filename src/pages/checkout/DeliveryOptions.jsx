import { formatMoney } from "../../utils/money";
import dayjs from "dayjs";

export function DeliveryOptions ({cartItem, deliveryOps }) {
    return (
        <div className="delivery-options">
            <div className="delivery-options-title">
                Choose a delivery option:
            </div>

            {deliveryOps.map((deliveryOps) => {
                let priceString = "FREE SHIPPING";
                if (deliveryOps.priceCents > 0) {
                priceString = `${formatMoney(deliveryOps.priceCents)} - Shipping `;
                }
                return (
                <>
                    <div key={deliveryOps.id} className="delivery-option">
                    <input
                        type="radio"
                        checked={
                        deliveryOps.id === cartItem.deliveryOptionId
                        }
                        className="delivery-option-input"
                        name={`delivery-option-${cartItem.productId}`}
                    />
                    <div>
                        <div className="delivery-option-date">
                        {dayjs(
                            deliveryOps.estimatedDeliveryTimeMs,
                        ).format("dddd, MMMM, D")}
                        </div>
                        <div className="delivery-option-price">
                        {priceString}
                        </div>
                    </div>
                    </div>
                </>
                );
            })}
        </div>
    );
}