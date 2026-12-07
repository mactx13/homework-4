"use strict";
// Рассчет стоимости заказа
function calculateOrder(order) {
    const subtotal = order.unitPrice * order.quantity;
    const delivery = order.deliveryMethod === "courier" ? 300 : 0;
    const urgency = order.urgent ? 500 : 0;
    const total = subtotal + delivery + urgency;
    return {
        subtotal,
        delivery,
        urgency,
        total
    };
}
// Печать результата расчёта
function printOrder(order) {
    const result = calculateOrder(order);
    console.log(`${order.productName} | подытог: ${result.subtotal} | доставка: ${result.delivery} | срочность: ${result.urgency} | итого: ${result.total}`);
}
// Проверочные заказы
const orders = [
    {
        productName: "Набор стикеров",
        unitPrice: 250,
        quantity: 4,
        deliveryMethod: "pickup",
        urgent: false
    },
    {
        productName: "Футболка",
        unitPrice: 1200,
        quantity: 2,
        deliveryMethod: "courier",
        urgent: true
    }
];
// Вывод результатов
for (const order of orders) {
    printOrder(order);
}
