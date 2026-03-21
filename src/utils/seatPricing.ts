export function getSeatPrice(seatNumber: number): number {
  if (seatNumber >= 1 && seatNumber <= 10) return 150;
  if (seatNumber >= 11 && seatNumber <= 20) return 180;
  if (seatNumber >= 21 && seatNumber <= 30) return 200;
  return 0;
}

export function getTotalPrice(seats: number[]): number {
  return seats.reduce((sum, seat) => sum + getSeatPrice(seat), 0);
}

