import { PageHero, PageShell } from "../components";
import { PhotoUploadBox } from "../interactive-widgets";
import { T } from "../localized";
import { gallery } from "../site-data";

export default function GalleryPage() {
  return (
    <PageShell>
      <main>
        <PageHero
          eyebrow={{ en: "Photo Gallery", hi: "फोटो गैलरी" }}
          title={{
            en: "See the stay before you arrive",
            hi: "आने से पहले ठहराव देखें",
          }}
          copy={{
            en: "A calm look at the exterior, rooms, lobby, dining area, bathroom and guest entrance.",
            hi: "एक्सटीरियर, रूम, लॉबी, डाइनिंग एरिया, बाथरूम और प्रवेश की साफ झलक।",
          }}
          image="/images/gallery-lobby.png"
        />

        <section className="section gallery-page-grid">
          {gallery.map((item, index) => (
            <figure
              className={index === 0 || index === 1 ? "gallery-tile wide" : "gallery-tile"}
              key={item.title.en}
            >
              <img src={item.image} alt={item.title.en} />
              <figcaption>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <T text={item.title} />
              </figcaption>
            </figure>
          ))}
        </section>

        <PhotoUploadBox />
      </main>
    </PageShell>
  );
}
