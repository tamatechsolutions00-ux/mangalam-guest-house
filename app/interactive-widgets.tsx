"use client";

import { useEffect, useMemo, useState } from "react";
import { Camera, ImagePlus, Star, UploadCloud } from "lucide-react";
import { T } from "./localized";

type Review = {
  name: string;
  rating: string;
  message: string;
};

export function ReviewBox() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [name, setName] = useState("");
  const [rating, setRating] = useState("5");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("mgh-reviews");
    if (saved) {
      setReviews(JSON.parse(saved));
    }
  }, []);

  const submitReview = () => {
    if (!name.trim() || !message.trim()) return;
    const next = [{ name, rating, message }, ...reviews].slice(0, 4);
    setReviews(next);
    localStorage.setItem("mgh-reviews", JSON.stringify(next));
    setName("");
    setMessage("");
    setRating("5");
  };

  return (
    <section className="section guest-action-panel">
      <div className="section-heading left">
        <p className="eyebrow">
          <T text={{ en: "Guest Review", hi: "गेस्ट रिव्यू" }} />
        </p>
        <h2>
          <T text={{ en: "Share your stay experience", hi: "अपना अनुभव लिखें" }} />
        </h2>
      </div>
      <div className="guest-widget-grid">
        <div className="review-form">
          <label>
            <T text={{ en: "Your Name", hi: "आपका नाम" }} />
            <input value={name} onChange={(event) => setName(event.target.value)} />
          </label>
          <label>
            <T text={{ en: "Rating", hi: "रेटिंग" }} />
            <select value={rating} onChange={(event) => setRating(event.target.value)}>
              <option value="5">5 Star</option>
              <option value="4">4 Star</option>
              <option value="3">3 Star</option>
            </select>
          </label>
          <label>
            <T text={{ en: "Review", hi: "रिव्यू" }} />
            <textarea
              rows={4}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
            />
          </label>
          <button type="button" className="gold-button" onClick={submitReview}>
            <Star size={17} fill="currentColor" />
            <T text={{ en: "Submit Review", hi: "रिव्यू भेजें" }} />
          </button>
        </div>
        <div className="review-preview">
          {reviews.length === 0 ? (
            <p>
              <T
                text={{
                  en: "Submitted reviews will appear here for preview.",
                  hi: "आपके भेजे हुए रिव्यू यहां दिखाई देंगे।",
                }}
              />
            </p>
          ) : (
            reviews.map((review, index) => (
              <article key={`${review.name}-${index}`}>
                <span>{"★".repeat(Number(review.rating))}</span>
                <p>{review.message}</p>
                <strong>{review.name}</strong>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

export function PhotoUploadBox() {
  const [files, setFiles] = useState<File[]>([]);

  const previews = useMemo(
    () =>
      files.map((file) => ({
        name: file.name,
        url: URL.createObjectURL(file),
      })),
    [files],
  );

  useEffect(() => {
    return () => previews.forEach((preview) => URL.revokeObjectURL(preview.url));
  }, [previews]);

  return (
    <section className="section upload-panel">
      <div>
        <p className="eyebrow">
          <T text={{ en: "Photo Upload", hi: "फोटो अपलोड" }} />
        </p>
        <h2>
          <T text={{ en: "Add guest photos", hi: "गेस्ट फोटो जोड़ें" }} />
        </h2>
        <p>
          <T
            text={{
              en: "Choose photos to preview them in this gallery section.",
              hi: "फोटो चुनें और उन्हें इस गैलरी सेक्शन में देखें।",
            }}
          />
        </p>
      </div>
      <label className="upload-drop">
        <UploadCloud size={34} />
        <strong>
          <T text={{ en: "Select Photos", hi: "फोटो चुनें" }} />
        </strong>
        <span>
          <T text={{ en: "PNG or JPG images", hi: "PNG या JPG इमेज" }} />
        </span>
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={(event) => setFiles(Array.from(event.target.files ?? []))}
        />
      </label>
      <div className="upload-preview-grid">
        {previews.length === 0 ? (
          <div className="empty-upload">
            <Camera size={24} />
            <T text={{ en: "No photos selected", hi: "अभी कोई फोटो नहीं चुना गया" }} />
          </div>
        ) : (
          previews.map((preview) => (
            <figure key={preview.url}>
              <img src={preview.url} alt={preview.name} />
              <figcaption>
                <ImagePlus size={15} />
                {preview.name}
              </figcaption>
            </figure>
          ))
        )}
      </div>
    </section>
  );
}
