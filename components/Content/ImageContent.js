"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const DEFAULT_PHOTO_SIZE = {
  width: 1500,
  height: 1000,
  aspectRatio: "3 / 2",
};

const ImageContent = ({ file, desc, stepNum, photoSize }) => {
  const [imagePath, setImagePath] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const size = photoSize || DEFAULT_PHOTO_SIZE;

  useEffect(() => {
    setLoaded(false);
    setFailed(false);

    if (!file) {
      setImagePath(null);
      return;
    }

    const basePath = window.location.pathname.endsWith("/")
      ? window.location.pathname
      : window.location.pathname + "/";

    setImagePath(`${basePath}images/guide/${encodeURIComponent(file)}`);
  }, [file]);

  return (
    <div
      className={`photo-frame${loaded && !failed ? " has-image" : ""}`}
      data-step={stepNum}
      style={{ aspectRatio: size.aspectRatio }}
    >
      {imagePath && !failed && (
        <Image
          src={imagePath}
          alt={desc || file || `Step ${stepNum}`}
          width={size.width}
          height={size.height}
          unoptimized
          onLoad={() => setLoaded(true)}
          onError={() => {
            setFailed(true);
            setLoaded(false);
          }}
        />
      )}
      <svg
        className="photo-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <circle cx="8.5" cy="10.5" r="1.5" />
        <path d="M21 15l-5-5L5 19" />
      </svg>
      {desc && <div className="photo-desc">{desc}</div>}
      <div className="photo-file">
        images/guide/{file} ({size.aspectRatio})
      </div>
    </div>
  );
};

export default ImageContent;
