import { useState } from "react";

interface GalleryImage {
  src: string;
  alt: string;
}

interface ProductGalleryProps {
  images: GalleryImage[];
}

export function ProductGallery({ images }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = images[activeIndex] ?? images[0];

  if (!current) {
    return null;
  }

  return (
    <div>
      <div className="gallery__stage">
        <img src={current.src} alt={current.alt} width={800} height={600} />
      </div>

      {images.length > 1 && (
        <div className="gallery__thumbs" role="group" aria-label="Product views">
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              className="gallery__thumb"
              aria-current={index === activeIndex ? "true" : undefined}
              aria-label={`View image ${index + 1}: ${image.alt}`}
              onClick={() => setActiveIndex(index)}
            >
              <img src={image.src} alt="" width={120} height={90} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
