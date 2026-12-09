"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Bed, PencilSimple, Plus, Trash, UsersThree } from "@phosphor-icons/react";
import { Button, Group, Modal, Stack, Text } from "@mantine/core";
import { properties } from "@/data/properties";
import { useLandlordPortal } from "../LandlordPortalProvider";
import { notifications } from "@mantine/notifications";
import { ImageUploadPanel } from "./ImageUploadPanel";

export function RoomInventoryContent({ propertyId }: { propertyId: string }) {
  const [roomToArchive, setRoomToArchive] = useState<string | null>(null);
  const sourceProperty = properties.find((item) => item.id === propertyId);
  const { propertyDrafts, rooms, archiveRoom, propertyImages, addPropertyImages, removePropertyImage, reorderPropertyImages, setPrimaryPropertyImage } = useLandlordPortal();
  const draft = propertyDrafts.find((item) => item.propertyId === propertyId);
  if (!sourceProperty && !draft) return <div className="landlordPropertyEmpty"><h2>Property unavailable</h2><Link className="landlordInlineLink" href="/landlord/properties">Back to properties <ArrowLeft size={16} /></Link></div>;
  const propertyName = sourceProperty?.name ?? draft?.name ?? "Property draft";
  const propertyAddress = sourceProperty?.address ?? draft?.address ?? "Address not added yet";
  const propertyRooms = rooms.filter((room) => room.propertyId === propertyId);
  const available = propertyRooms.reduce((total, room) => total + room.availableUnits, 0);
  const occupied = propertyRooms.reduce((total, room) => total + room.occupiedUnits, 0);
  const draftImages = propertyImages[propertyId] ?? [];
  function confirmArchive() {
    if (!roomToArchive) return;
    archiveRoom(roomToArchive);
    setRoomToArchive(null);
    notifications.show({ title: "Room type archived", message: "This room is now unavailable in the current demo session.", color: "green" });
  }
  return <><div className="landlordRoomInventory"><Link className="landlordBackLink" href={sourceProperty ? `/landlord/properties/${propertyId}` : "/landlord/properties"}><ArrowLeft size={17} /> Back to property</Link><div className="landlordDetailsHeading"><div><p className="sectionKicker">Room inventory</p><h2>{propertyName}</h2><p>{propertyAddress}</p></div><Button component={Link} href={`/landlord/properties/${propertyId}/rooms/new`} color="silong" leftSection={<Plus size={18} />}>Add room type</Button></div>{draft && <><p className="landlordSessionNotice">This property is a frontend-only draft. Add at least one room type before continuing.</p><ImageUploadPanel propertyId={propertyId} heading="Property images" description="Add exterior and shared-area photos for this new draft. These are temporary previews for this frontend demo." images={draftImages} onAdd={(images) => addPropertyImages(propertyId, images)} onRemove={(imageId) => removePropertyImage(propertyId, imageId)} onReorder={(imageIds) => reorderPropertyImages(propertyId, imageIds)} onSetPrimary={(imageId) => setPrimaryPropertyImage(propertyId, imageId)} /></>}<div className="landlordInventoryStats"><span><b>{propertyRooms.length}</b> room types</span><span><b>{available}</b> available spaces</span><span><b>{occupied}</b> occupied spaces</span></div><div className="landlordRoomGrid">{propertyRooms.map((room) => <article className="landlordRoomCard" key={room.id}><div className="landlordRoomCardTop"><span className={`landlordStatus landlordStatus-${room.status}`}>{room.status}</span><span>{room.updatedAt.slice(0, 10)}</span></div><h3>{room.name}</h3><p className="landlordRoomType"><Bed size={16} /> {room.type}</p><div className="landlordRoomFacts"><span><b>₱{room.monthlyPrice.toLocaleString()}</b> / month</span><span><UsersThree size={16} /> {room.availableUnits} of {room.capacity} available</span></div><div className="landlordRoomTags"><span>{room.bathroom}</span><span>{room.furnished ? "Furnished" : "Unfurnished"}</span><span>{room.airConditioned ? "Air-conditioned" : "Fan room"}</span></div><div className="landlordRoomActions"><Button component={Link} href={`/landlord/properties/${propertyId}/rooms/${room.id}/edit`} variant="light" color="silong" leftSection={<PencilSimple size={16} />}>Edit</Button>{room.status !== "unavailable" && <Button variant="subtle" color="red" onClick={() => setRoomToArchive(room.id)} leftSection={<Trash size={16} />}>Archive</Button>}</div></article>)}</div>{propertyRooms.length === 0 && <div className="emptyState compactEmpty"><h3>No room types yet</h3><p>Add the first room type so tenants can understand what is available.</p></div>}</div><Modal opened={roomToArchive !== null} onClose={() => setRoomToArchive(null)} title="Archive room type" centered><Stack gap="md"><Text size="sm">Archiving makes this room unavailable in the current frontend demo session. You can still view the archived record in this inventory.</Text><Group justify="flex-end"><Button variant="default" onClick={() => setRoomToArchive(null)}>Cancel</Button><Button color="red" onClick={confirmArchive}>Archive room</Button></Group></Stack></Modal></>;
}
