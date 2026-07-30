import { PageHero, PageShell } from "../components";
import { labels, T } from "../localized";
import { rooms, whatsappLink } from "../site-data";

export default function RoomsPage() {
  return (
    <PageShell>
      <main>
        <PageHero
          eyebrow={{ en: "Rooms & Tariff", hi: "रूम और किराया" }}
          title={{
            en: "Premium comfort for every stay",
            hi: "हर ठहराव के लिए प्रीमियम आराम",
          }}
          copy={{
            en: "Choose from deluxe, family and standard rooms with clean interiors, essential amenities and quick booking support.",
            hi: "डीलक्स, फैमिली और स्टैंडर्ड रूम में साफ इंटीरियर, जरूरी सुविधाएं और तेज बुकिंग सपोर्ट पाएं।",
          }}
          image="/images/deluxe-room.png"
        />

        <section className="section room-list">
          {rooms.map((room, index) => (
            <article className="room-detail" key={room.name.en}>
              <img src={room.image} alt={room.name.en} />
              <div className="room-detail-copy">
                <span className="room-count">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2>
                  <T text={room.name} />
                </h2>
                <p>
                  <T text={room.detail} />
                </p>
                <div className="amenity-list">
                  {room.features.map((feature) => (
                    <span key={feature.en}>
                      <T text={feature} />
                    </span>
                  ))}
                </div>
                <div className="price-row">
                  <div>
                    <strong>{room.price}</strong>
                    <small>
                      <T text={room.per} />
                    </small>
                  </div>
                  <a className="gold-button" href={whatsappLink}>
                    <T text={labels.bookNow} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>
    </PageShell>
  );
}
