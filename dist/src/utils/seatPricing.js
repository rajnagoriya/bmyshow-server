"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSeatPrice = getSeatPrice;
exports.getTotalPrice = getTotalPrice;
function getSeatPrice(seatNumber) {
    if (seatNumber >= 1 && seatNumber <= 10)
        return 150;
    if (seatNumber >= 11 && seatNumber <= 20)
        return 180;
    if (seatNumber >= 21 && seatNumber <= 30)
        return 200;
    return 0;
}
function getTotalPrice(seats) {
    return seats.reduce((sum, seat) => sum + getSeatPrice(seat), 0);
}
//# sourceMappingURL=seatPricing.js.map