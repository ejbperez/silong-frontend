"use client";

import Image from "next/image";
import { useRef, useState, type ChangeEvent, type DragEvent } from "react";
import { ArrowDown, ArrowUp, ImageSquare, Star, Trash, UploadSimple, X } from "@phosphor-icons/react";
import { Button, Group, Modal, Stack, Text } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import type { LandlordImageDraft } from "../types";

const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_FILE_SIZE = 5 * 1024 * 1024;
export const MAX_PROPERTY_IMAGES = 8;

interface ImageUploadPanelProps {
  propertyId: string;
  idPrefix?: string;
  maxImages?: number;
  heading?: string;
  description?: string;
  images: LandlordImageDraft[];
  onAdd: (images: LandlordImageDraft[]) => void;
  onRemove: (imageId: string) => void;
  onReorder: (imageIds: string[]) => void;
  onSetPrimary: (imageId: string) => void;
}

function defaultAltText(fileName: string) {
  const readableName = fileName.replace(/\.[^/.]+$/, "").replace(/[-_]+/g, " ").trim();
  return readableName ? `Property photo: ${readableName}` : "Property accommodation photo";
}

export function ImageUploadPanel({ propertyId, idPrefix = propertyId, maxImages = MAX_PROPERTY_IMAGES, heading = "Property images", description = `Add up to ${maxImages} JPG, PNG, or WebP images. Uploads are temporary previews for this frontend demo.`, images, onAdd, onRemove, onReorder, onSetPrimary }: ImageUploadPanelProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());
  const [retryTokens, setRetryTokens] = useState<Record<string, number>>({});
  const [imageToRemove, setImageToRemove] = useState<string | null>(null);

  function processFiles(fileList: FileList | File[]) {
    const files = Array.from(fileList);
    const invalidTypeCount = files.filter((file) => !ACCEPTED_TYPES.includes(file.type)).length;
    const oversizedCount = files.filter((file) => file.size > MAX_FILE_SIZE).length;
    const validFiles = files.filter((file) => ACCEPTED_TYPES.includes(file.type) && file.size <= MAX_FILE_SIZE);
    const availableSlots = maxImages - images.length;
    const filesToAdd = validFiles.slice(0, Math.max(availableSlots, 0));

    if (invalidTypeCount > 0 || oversizedCount > 0 || validFiles.length > filesToAdd.length) {
      const reasons = [
        invalidTypeCount > 0 ? `${invalidTypeCount} unsupported file${invalidTypeCount === 1 ? "" : "s"}` : "",
        oversizedCount > 0 ? `${oversizedCount} file${oversizedCount === 1 ? "" : "s"} over 5 MB` : "",
        validFiles.length > filesToAdd.length ? `maximum of ${maxImages} image${maxImages === 1 ? "" : "s"} reached` : "",
      ].filter(Boolean).join("; ");
      notifications.show({ title: "Some images were not added", message: reasons, color: "red" });
    }

    if (filesToAdd.length === 0) return;
    const drafts = filesToAdd.map((file, index) => ({
      id: `${idPrefix}-image-${Date.now()}-${index}`,
      propertyId,
      src: URL.createObjectURL(file),
      alt: defaultAltText(file.name),
      fileName: file.name,
      fileSize: file.size,
      isPrimary: images.length === 0 && index === 0,
      isTemporary: true,
      sortOrder: images.length + index,
    }));
    onAdd(drafts);
    notifications.show({ title: "Images added", message: `${drafts.length} image${drafts.length === 1 ? "" : "s"} added to this demo session.`, color: "green" });
  }

  function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
    if (event.currentTarget.files) processFiles(event.currentTarget.files);
    event.currentTarget.value = "";
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragActive(false);
    processFiles(event.dataTransfer.files);
  }

  function moveImage(imageId: string, direction: -1 | 1) {
    const currentIndex = images.findIndex((image) => image.id === imageId);
    const nextIndex = currentIndex + direction;
    if (currentIndex < 0 || nextIndex < 0 || nextIndex >= images.length) return;
    const nextIds = images.map((image) => image.id);
    [nextIds[currentIndex], nextIds[nextIndex]] = [nextIds[nextIndex], nextIds[currentIndex]];
    onReorder(nextIds);
  }

  function confirmRemove() {
    if (!imageToRemove) return;
    onRemove(imageToRemove);
    setImageToRemove(null);
    notifications.show({ title: "Image removed", message: "The image was removed from this demo session.", color: "green" });
  }

  return <section className="landlordFormCard landlordImagePanel" aria-labelledby="property-images-heading">
    <div className="landlordFormCardHeader"><div><h3 id="property-images-heading">{heading}</h3><p>{description}</p></div></div>
    <div className={`landlordImageDropzone ${dragActive ? "landlordImageDropzoneActive" : ""}`} onDragEnter={(event) => { event.preventDefault(); setDragActive(true); }} onDragOver={(event) => event.preventDefault()} onDragLeave={(event) => { if (event.currentTarget === event.target) setDragActive(false); }} onDrop={handleDrop}>
      <input ref={inputRef} className="landlordImageInput" type="file" accept={ACCEPTED_TYPES.join(",")} multiple onChange={handleInputChange} aria-label="Choose property images" />
      <ImageSquare size={30} aria-hidden="true" />
      <strong>Drop property images here</strong>
      <span>or</span>
      <Button type="button" variant="light" color="silong" leftSection={<UploadSimple size={17} />} onClick={() => inputRef.current?.click()}>Browse images</Button>
    <small>{images.length} of {maxImages} image{maxImages === 1 ? "" : "s"} selected · Maximum 5 MB each</small>
    </div>
    {images.length > 0 ? <div className="landlordImageGrid" aria-live="polite">{images.map((image, index) => <article className="landlordImageCard" key={image.id}><div className="landlordImagePreview">{failedImages.has(image.id) ? <div className="landlordImageFallback" role="img" aria-label={`${image.alt}. Image preview unavailable.`}><ImageSquare size={25} /><span>Preview unavailable</span><Button type="button" variant="subtle" size="compact-xs" onClick={() => { setFailedImages((current) => { const next = new Set(current); next.delete(image.id); return next; }); setRetryTokens((current) => ({ ...current, [image.id]: (current[image.id] ?? 0) + 1 })); }}>Retry</Button></div> : <Image key={`${image.id}-${retryTokens[image.id] ?? 0}`} src={image.src} alt={image.alt} fill sizes="(max-width: 700px) 100vw, 240px" unoptimized onError={() => setFailedImages((current) => new Set(current).add(image.id))} />}</div><div className="landlordImageCardBody"><div className="landlordImageCardTitle"><span>{image.isPrimary ? "Primary image" : `Image ${index + 1}`}</span>{image.isTemporary && <small>Temporary</small>}</div><p title={image.fileName ?? image.alt}>{image.fileName ?? image.alt}</p><Group gap="xs" className="landlordImageControls"><Button type="button" variant="subtle" color="silong" size="compact-sm" aria-label={`Move ${image.alt} up`} disabled={index === 0} onClick={() => moveImage(image.id, -1)}><ArrowUp size={16} /></Button><Button type="button" variant="subtle" color="silong" size="compact-sm" aria-label={`Move ${image.alt} down`} disabled={index === images.length - 1} onClick={() => moveImage(image.id, 1)}><ArrowDown size={16} /></Button><Button type="button" variant={image.isPrimary ? "filled" : "light"} color="silong" size="compact-sm" aria-pressed={image.isPrimary} onClick={() => onSetPrimary(image.id)} leftSection={<Star size={15} weight={image.isPrimary ? "fill" : "regular"} />}>{image.isPrimary ? "Primary" : "Set primary"}</Button><Button type="button" variant="subtle" color="red" size="compact-sm" aria-label={`Remove ${image.alt}`} onClick={() => setImageToRemove(image.id)}><Trash size={16} /></Button></Group></div></article>)}</div> : <div className="landlordImageEmpty"><ImageSquare size={25} /><span>No property images added yet.</span></div>}
    <Modal opened={imageToRemove !== null} onClose={() => setImageToRemove(null)} title="Remove this image?" centered><Stack gap="md"><Text size="sm">This removes the image from the current frontend demo session. It will not delete a server-uploaded file.</Text><Group justify="flex-end"><Button variant="default" onClick={() => setImageToRemove(null)}>Keep image</Button><Button color="red" onClick={confirmRemove} leftSection={<X size={16} />}>Remove image</Button></Group></Stack></Modal>
  </section>;
}
