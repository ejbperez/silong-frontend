import type { LandlordReservation, LandlordReservationStatus } from "./types";

type LandlordReservationDecision = Extract<LandlordReservationStatus, "approved" | "declined">;

interface ReservationActionResult {
  success: boolean;
  message: string;
  reservations: LandlordReservation[];
}

export function respondToLandlordReservation(
  reservations: LandlordReservation[],
  reservationId: string,
  decision: LandlordReservationDecision,
  response: string,
  respondedAt: string,
): ReservationActionResult {
  const reservation = reservations.find((item) => item.id === reservationId);
  if (!reservation) return { success: false, message: "This reservation could not be found.", reservations };
  if (reservation.status !== "pending") return { success: false, message: "Only pending reservations can be updated.", reservations };

  const normalizedResponse = response.trim();
  return {
    success: true,
    message: decision === "approved" ? "Reservation approved." : "Reservation declined.",
    reservations: reservations.map((item) => item.id === reservationId ? {
      ...item,
      status: decision,
      landlordResponse: normalizedResponse || undefined,
      respondedAt,
    } : item),
  };
}
