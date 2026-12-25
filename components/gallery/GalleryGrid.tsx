'use client';

import { useState, useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import { useTheme } from '@/components/ThemeProvider';
import type { GalleryItem } from '@/app/gallery/page';
import Image from 'next/image';

const FADE_MS = 250;
const ZOOM_MS = 450;
const ZOOM_RADIUS = 12;

type Rect = { left: number; top: number; width: number; height: number };

// The painted area of an object-fit: contain image inside its box
function contentRect(img: HTMLImageElement): Rect {
  const box = img.getBoundingClientRect();
  const ratio = img.naturalWidth / img.naturalHeight || box.width / box.height;
  const width = Math.min(box.width, box.height * ratio);
  const height = width / ratio;
  return {
    left: box.left + (box.width - width) / 2,
    top: box.top + (box.height - height) / 2,
    width,
    height,
  };
}

// Largest centered rect for the image that fits the viewport
function zoomRect(item: GalleryItem): Rect {
  const scale = Math.min(
    (window.innerWidth * 0.92) / item.width,
    (window.innerHeight * 0.9) / item.height,
  );
  const width = item.width * scale;
  const height = item.height * scale;
  return {
    left: (window.innerWidth - width) / 2,
    top: (window.innerHeight - height) / 2,
    width,
    height,
  };
}

// Transform that makes the zoomed image sit exactly over the modal image
function flipFrom(origin: Rect, target: Rect) {
  const scale = origin.width / target.width;
  return {
    transform: `translate(${origin.left - target.left}px, ${origin.top - target.top}px) scale(${scale})`,
    borderRadius: `${4 / scale}px`,
  };
}

// Phone layout: two columns, top to bottom, by item id
const MOBILE_COLUMNS = [
  [1, 8, 4, 7, 6], // Typographic Posters, Mantis, Elysian, Ruby, Fly Into The Sun
  [5, 2, 9, 3],    // Remnants, Fish Screwdriver, Psyche, Rays With Plumeria
];

export default function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const { theme } = useTheme();
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const [isClosing, setIsClosing] = useState(false);
  const [zoom, setZoom] = useState<{ target: Rect; open: boolean } | null>(null);
  const modalImgRef = useRef<HTMLImageElement>(null);
  const zoomImgRef = useRef<HTMLImageElement>(null);
  const isWhimsy = theme === 'whimsy';

  const openModal = (item: GalleryItem) => {
    setIsClosing(false);
    setSelected(item);
  };

  const closeModal = useCallback(() => {
    setIsClosing(true);
    setTimeout(() => {
      setSelected(null);
      setIsClosing(false);
    }, FADE_MS);
  }, []);

  const openZoom = () => {
    if (selected) setZoom({ target: zoomRect(selected), open: true });
  };

  const closeZoom = useCallback(() => {
    const img = zoomImgRef.current;
    const modalImg = modalImgRef.current;
    if (!img || !modalImg || !zoom) return setZoom(null);
    Object.assign(img.style, flipFrom(contentRect(modalImg), zoom.target));
    setZoom({ ...zoom, open: false });
    setTimeout(() => {
      delete img.dataset.flipped;
      setZoom(null);
    }, ZOOM_MS);
  }, [zoom]);

  // Start the zoomed image over the modal image, then let it grow into place
  useLayoutEffect(() => {
    const img = zoomImgRef.current;
    const modalImg = modalImgRef.current;
    if (!zoom?.open || !img || !modalImg || img.dataset.flipped) return;
    img.dataset.flipped = '1';
    img.style.transition = 'none';
    Object.assign(img.style, flipFrom(contentRect(modalImg), zoom.target));
    img.getBoundingClientRect();
    img.style.transition = '';
    img.style.transform = '';
    img.style.borderRadius = `${ZOOM_RADIUS}px`;
  }, [zoom]);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (zoom) closeZoom();
      else closeModal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected, zoom, closeZoom, closeModal]);

  const col1 = items.filter(i => i.column === 1);
  const col2 = items.filter(i => i.column === 2);
  const col3 = items.filter(i => i.column === 3);

  // Anything not placed yet (a newly added piece) goes at the end of the first column
  const placed = MOBILE_COLUMNS.flat();
  const mobileColumns = MOBILE_COLUMNS.map((ids, i) => [
    ...ids.flatMap(id => items.find(item => item.id === id) ?? []),
    ...(i === 0 ? items.filter(item => !placed.includes(item.id)) : []),
  ]);

  const renderItem = (item: GalleryItem) => (
    <div
      key={item.id}
      className="gallery-item"
      role="button"
      onClick={() => openModal(item)}
    >
      <Image
        src={item.image}
        width={item.width}
        height={item.height}
        sizes="(max-width: 768px) 50vw, 33vw"
        alt={item.title}
        className="gallery-item-img"
      />
      <div className={`gallery-overlay ${isWhimsy ? 'gallery-overlay--whimsy' : 'gallery-overlay--corp'}`} />
      <span className="gallery-title">{item.title}</span>
    </div>
  );

  return (
    <>
      <div className="gallery-masonry mobile-only">
        {mobileColumns.map((column, i) => (
          <div className="gallery-col" key={i}>{column.map(renderItem)}</div>
        ))}
      </div>
      <div className="gallery-masonry desktop-only">
        <div className="gallery-col">{col1.map(renderItem)}</div>
        <div className="gallery-col">{col2.map(renderItem)}</div>
        <div className="gallery-col">{col3.map(renderItem)}</div>
      </div>

      {selected && (
        <div
          className={`gallery-modal-backdrop${isClosing ? ' gallery-modal-backdrop--closing' : ''}`}
          onClick={closeModal}
        >
          <div
            className={`gallery-modal ${isWhimsy ? 'gallery-modal--whimsy' : 'gallery-modal--corp'}`}
            onClick={e => e.stopPropagation()}
          >
            <div className="gallery-modal-img-wrap">
              <Image
                ref={modalImgRef}
                src={selected.image}
                width={selected.width}
                height={selected.height}
                sizes="(max-width: 768px) 100vw, 480px"
                alt={selected.title}
                className="gallery-modal-img"
                style={{ visibility: zoom ? 'hidden' : undefined }}
                role="button"
                aria-label="Expand image"
                onClick={openZoom}
              />
            </div>
            <div className="gallery-modal-info">
              <div className="gallery-modal-header">
                <h2 className="gallery-modal-title">{selected.title}</h2>
                <span className="gallery-modal-year">{selected.year}</span>
              </div>
              <span className="gallery-modal-size">{selected.size}</span>
              <p className="gallery-modal-desc">{selected.description}</p>
            </div>
            <button
              className="gallery-modal-close"
              onClick={closeModal}
              aria-label="Close"
            >
              ×
            </button>
          </div>
        </div>
      )}

      {/* Mounted (hidden) with the modal so the large image is loaded before it's clicked */}
      {selected && (
        <div
          className={`gallery-zoom${!zoom ? ' gallery-zoom--idle' : zoom.open ? '' : ' gallery-zoom--closing'}`}
          onClick={closeZoom}
          aria-hidden={!zoom}
        >
          <Image
            ref={zoomImgRef}
            src={selected.image}
            width={selected.width}
            height={selected.height}
            sizes="92vw"
            alt={selected.title}
            className="gallery-zoom-img"
            style={zoom?.target ?? zoomRect(selected)}
            loading="eager"
          />
        </div>
      )}
    </>
  );
}
