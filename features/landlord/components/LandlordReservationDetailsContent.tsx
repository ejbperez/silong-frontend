"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, CalendarBlank, ChatCircleText, CheckCircle, ClipboardText, Clock, MapPin, UsersThree, XCircle } from "@phosphor-icons/react";
import { Alert, Button, Group, Modal, Textarea } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { properties } from "@/data/properties";
import { useLandlordPortal } from "../LandlordPortalProvider";
import type { LandlordReservationStatus } from "../types";

function formatDate(value?: string) {
  if (!value) return "Not provided";
  const [year, month, day] = value.slice(0, 10).split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-PH", { month: "short", day: "numeric", year: "numeric" });
}

function statusLabel(status: LandlordReservationStatus) {
  return status.charAt(0).toUpperCase() + status.slice(1);
}

export function LandlordReservationDetailsContent({ reservationId }: { reservationId: string }) {
  const { reservations, rooms, respondToReservation } = useLandlordPortal();
  const reservation = reservations.find((item) => item.id === reservationId);
  const [decision, setDecision] = useState<"approved" | "declined" | null>(null);
  const [response, setResponse] = useState("");
  const [feedback, setFeedback] = useState("");

  if (!reservation) return <div className="landlordPropertyEmpty"><XCircle size={32} weight="duotone" /><h2>Reservation unavailable</h2><p>This reservation could not be found in the current frontend session.</p><Link className="landlordInlineLink" href="/landlord/reservations"><ArrowLeft size={16} /> Back to reservations</Link></div>;
  const property = properties.find((item) => item.id === reservation.propertyId);
  const room = rooms.find((item) => item.id === reservation.roomId);
  if (!property) return <Alert color="red">The property connected to this reservation could not be found.</Alert>;
  const currentReservation = reservation;

  function submitDecision() {
    if (!decision) return;
    const result = respondToReservation(currentReservation.id, decision, response);
    if (!result.success) {
      setFeedback(result.message);
      notifications.show({ title: "Reservation not updated", message: result.message, color: "red" });
      return;
    }
    setDecision(null);
    setResponse("");
    setFeedback(result.message);
    notifications.show({ title: result.message, message: "The change is temporary in this frontend demo session.", color: "green" });
  }

  return <div className="landlordReservationDetailsPage">
    <Link className="landlordBackLink" href="/landlord/reservations"><ArrowLeft size={17} /> Back to reservations</Link>
    <div className="landlordDetailsHeading"><div><p className="sectionKicker">Reservation request</p><h2>{reservation.tenantName}</h2><p><ClipboardText size={16} /> {reservation.reference}</p></div><span className={`landlordStatus landlordStatus-${reservation.status}`}>{statusLabel(reservation.status)}</span></div>
    {feedback && <Alert color={feedback === "Reservation approved." ? "green" : "blue"} onClose={() => setFeedback("")} withCloseButton aria-live="polite">{feedback}</Alert>}
    <div className="landlordReservationDetailsGrid"><main className="landlordDetailsMain"><section className="landlordReservationProperty"><div className="landlordReservationPropertyIcon"><MapPin size={24} weight="duotone" /></div><div><h3>{property.name}</h3><p>{property.address}</p><strong>{room?.name ?? `Room ${reservation.roomId}`}</strong></div></section><div className="landlordDetailsFacts"><span><CalendarBlank size={18} /><b>Move-in</b><strong>{formatDate(reservation.moveInDate)}</strong></span><span><UsersThree size={18} /><b>Occupants</b><strong>{reservation.occupants}</strong></span><span><Clock size={18} /><b>Requested</b><strong>{formatDate(reservation.requestedAt)}</strong></span></div><section className="landlordDetailsSection"><h3><ChatCircleText size={18} /> Tenant message</h3><p className="landlordReservationMessage">{reservation.message}</p></section><section className="landlordDetailsSection"><h3>Tenant contact</h3><div className="landlordReservationContact"><span>{reservation.tenantEmail}</span><span>{reservation.tenantMobileNumber}</span></div></section><section className="landlordDetailsSection"><h3>Request activity</h3><ol className="landlordReservationTimeline"><li><span className="landlordReservationTimelineIcon landlordReservationTimelineIcon-pending"><Clock size={17} /></span><div><strong>Request submitted</strong><time dateTime={reservation.requestedAt}>{formatDate(reservation.requestedAt)}</time></div></li>{reservation.respondedAt && <li><span className={`landlordReservationTimelineIcon landlordReservationTimelineIcon-${reservation.status}`}>{reservation.status === "approved" ? <CheckCircle size={17} /> : <XCircle size={17} />}</span><div><strong>Request {reservation.status}</strong><time dateTime={reservation.respondedAt}>{formatDate(reservation.respondedAt)}</time>{reservation.landlordResponse && <p>{reservation.landlordResponse}</p>}</div></li>}</ol></section></main><aside className="landlordDetailsAside"><h3>Request actions</h3>{reservation.status === "pending" ? <><p>Choose whether you can accommodate this request. You can include a short response for the tenant.</p><Button color="silong" fullWidth onClick={() => setDecision("approved")} leftSection={<CheckCircle size={17} />}>Approve request</Button><Button color="red" variant="light" fullWidth onClick={() => setDecision("declined")} leftSection={<XCircle size={17} />}>Decline request</Button></> : <p className="tenantMuted">This request is already {reservation.status}. No further action is available.</p>}</aside></div>
    <Modal opened={decision !== null} onClose={() => setDecision(null)} title={`${decision === "approved" ? "Approve" : "Decline"} this request?`} centered><p className="tenantModalCopy">This will mark the request as {decision} for the current frontend demo session.</p><Textarea label="Response note (optional)" placeholder="Write a helpful note for the tenant" value={response} onChange={(event) => setResponse(event.currentTarget.value)} autosize minRows={3} /><Group justify="flex-end" mt="lg"><Button variant="default" onClick={() => setDecision(null)}>Keep request</Button><Button color={decision === "approved" ? "silong" : "red"} onClick={submitDecision}>Confirm {decision === "approved" ? "approval" : "decline"}</Button></Group></Modal>
  </div>;
}
