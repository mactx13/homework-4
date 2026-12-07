"use strict";
const receiptTitle = "Расчёт скидки";
function calcDiscountedPrice(price, percent) {
    return price - (price * percent) / 100;
}
function printReceipt(price, percent) {
    const finalPrice = calcDiscountedPrice(price, percent);
    console.log(`${receiptTitle}: цена ${price}, скидка ${percent}%, к оплате ${finalPrice}`);
}
printReceipt(2000, 15);
