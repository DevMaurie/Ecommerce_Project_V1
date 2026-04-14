import dayjs from "dayjs";

export function DeliveryDate({selectedDeliveryOps}) {
  return (
    <div className="delivery-date">
      Delivery date:{" "}
      {dayjs(selectedDeliveryOps.estimatedDeliveryTimeMs).format(
        "dddd, MMM, D",
      )}
    </div>
  );
}
