import { FacilityIcon, PageHero, PageShell } from "../components";
import { T } from "../localized";
import { facilities } from "../site-data";

export default function AboutPage() {
  return (
    <PageShell>
      <main>
        <PageHero
          eyebrow={{ en: "About Us", hi: "हमारे बारे में" }}
          title={{
            en: "A polished guest house for peaceful Patna stays",
            hi: "पटना में शांत ठहराव के लिए बेहतर गेस्ट हाउस",
          }}
          copy={{
            en: "Mangalm Guest House is made for guests who want clean rooms, a prime location and dependable support without unnecessary complications.",
            hi: "मंगलम गेस्ट हाउस उन मेहमानों के लिए है जो साफ कमरे, अच्छी लोकेशन और भरोसेमंद सपोर्ट चाहते हैं।",
          }}
          image="/images/gallery-parking.png"
        />

        <section className="section split-section about-story">
          <img
            className="split-image"
            src="/images/gallery-dining.png"
            alt="Dining area at Mangalm Guest House"
          />
          <div className="split-copy">
            <p className="eyebrow">
              <T text={{ en: "Our Promise", hi: "हमारा वादा" }} />
            </p>
            <h2>
              <T
                text={{
                  en: "Simple hospitality, handled with care.",
                  hi: "सरल मेहमाननवाजी, पूरी देखभाल के साथ।",
                }}
              />
            </h2>
            <p>
              <T
                text={{
                  en: "From arrival to checkout, the focus is on comfort: tidy rooms, responsive staff, clean bathrooms, safe parking and a location that keeps Patna travel convenient.",
                  hi: "आगमन से चेकआउट तक हमारा ध्यान आराम पर रहता है: साफ कमरे, मददगार स्टाफ, स्वच्छ बाथरूम, सुरक्षित पार्किंग और सुविधाजनक लोकेशन।",
                }}
              />
            </p>
            <p>
              <T
                text={{
                  en: "The visual style is premium, but the stay remains practical and affordable for families, business guests and short visits.",
                  hi: "लुक प्रीमियम है, लेकिन ठहराव परिवार, बिजनेस गेस्ट और छोटे विजिट के लिए व्यावहारिक और किफायती है।",
                }}
              />
            </p>
          </div>
        </section>

        <section className="section facility-showcase">
          {facilities.map((facility, index) => (
            <div className="facility-large" key={facility.key}>
              <span className="feature-icon">
                <FacilityIcon name={facility.key} />
              </span>
              <small>{String(index + 1).padStart(2, "0")}</small>
              <strong>
                <T text={facility.name} />
              </strong>
            </div>
          ))}
        </section>
      </main>
    </PageShell>
  );
}
