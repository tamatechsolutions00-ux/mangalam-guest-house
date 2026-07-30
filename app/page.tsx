import {
  FacilityIcon,
  FloatingWhatsApp,
  Footer,
  Header,
} from "./components";
import { HeroSlider } from "./hero-slider";
import { ReviewBox } from "./interactive-widgets";
import { labels, T } from "./localized";
import {
  facilities,
  guestAddress,
  phonePrimary,
  reviews,
  rooms,
  whatsappLink,
} from "./site-data";
import {
  BadgeCheck,
  BedDouble,
  CalendarCheck,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";

export default function Home() {
  return (
    <main>
      <Header />

      <section className="home-hero">
        <HeroSlider />
        <div className="home-hero-shade" />
        <div className="luxury-frame" aria-hidden="true" />
        <div className="home-hero-content">
          <div className="hero-kicker">
            <Sparkles size={16} strokeWidth={2.5} />
            <T
              text={{
                en: "Premium guest house in Patna",
                hi: "पटना का प्रीमियम गेस्ट हाउस",
              }}
            />
          </div>
          <h1>
            <T text={{ en: "Mangalm Guest House", hi: "मंगलम गेस्ट हाउस" }} />
          </h1>
          <p>
            <T
              text={{
                en: "Luxury feel, clean rooms and warm hospitality near Panchmukhi Hanuman Mandir, West Boring Canal Road. Book direct for deluxe, family and standard rooms with quick support.",
                hi: "पंचमुखी हनुमान मंदिर के पास, वेस्ट बोरिंग कैनाल रोड पर लक्जरी फील, साफ कमरे और बेहतर सेवा। डीलक्स, फैमिली और स्टैंडर्ड रूम के लिए सीधे बुकिंग करें।",
              }}
            />
          </p>
          <div className="hero-buttons">
            <a className="gold-button" href={whatsappLink}>
              <CalendarCheck size={18} strokeWidth={2.5} />
              <T text={labels.bookRoom} />
            </a>
            <a className="outline-button" href={`tel:${phonePrimary}`}>
              <PhoneCall size={18} strokeWidth={2.5} />
              <T text={labels.callNow} />
            </a>
          </div>
          <div className="hero-trust">
            <span>
              <Star size={17} fill="currentColor" />
              <T text={{ en: "4.9 guest rating", hi: "4.9 गेस्ट रेटिंग" }} />
            </span>
            <span>
              <MapPin size={17} />
              <T text={guestAddress} />
            </span>
            <span>
              <ShieldCheck size={17} />
              <T text={{ en: "Safe & clean stay", hi: "सुरक्षित और साफ ठहराव" }} />
            </span>
          </div>
        </div>
        <div className="hero-booking-panel">
          <p className="panel-eyebrow">
            <Sparkles size={15} strokeWidth={2.4} />
            <T text={{ en: "Direct Booking", hi: "सीधी बुकिंग" }} />
          </p>
          <h2 className="hero-rate-title">
            <span>
              <T text={{ en: "Rooms from", hi: "रूम शुरू" }} />
            </span>
            <strong>
              <T text={{ en: "Rs. 800/-", hi: "Rs. 800/- से" }} />
            </strong>
          </h2>
          <div>
            <span>
              <CalendarCheck size={16} strokeWidth={2.4} />
              <T text={{ en: "Check-in", hi: "चेक-इन" }} />
            </span>
            <strong>
              <T text={{ en: "Flexible", hi: "फ्लेक्सिबल" }} />
            </strong>
          </div>
          <div>
            <span>
              <PhoneCall size={16} strokeWidth={2.4} />
              <T text={{ en: "Support", hi: "सहायता" }} />
            </span>
            <strong>
              <T text={{ en: "24x7 Call", hi: "24x7 कॉल" }} />
            </strong>
          </div>
          <div>
            <span>
              <ShieldCheck size={16} strokeWidth={2.4} />
              <T text={{ en: "Location", hi: "लोकेशन" }} />
            </span>
            <strong>
              <T text={{ en: "Prime", hi: "प्राइम" }} />
            </strong>
          </div>
          <a className="panel-link" href={whatsappLink}>
            <T text={{ en: "Reserve on WhatsApp", hi: "WhatsApp पर बुक करें" }} />
          </a>
        </div>
      </section>

      <section className="feature-band">
        {facilities.slice(0, 4).map((facility, index) => (
          <div key={facility.key}>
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

      <section className="section premium-intro">
        <div className="intro-copy">
          <p className="eyebrow">
            <T text={{ en: "Luxury meets affordability", hi: "लक्जरी और किफायती सुविधा" }} />
          </p>
          <h2>
            <T
              text={{
                en: "Designed for comfort, privacy and effortless city access.",
                hi: "आराम, प्राइवेसी और आसान शहर पहुंच के लिए डिजाइन।",
              }}
            />
          </h2>
          <p>
            <T
              text={{
                en: "Mangalm Guest House keeps the experience simple and polished: welcoming reception, fresh rooms, warm service and a prime Patna location for family, business and short stays.",
                hi: "मंगलम गेस्ट हाउस में स्वागतपूर्ण रिसेप्शन, फ्रेश रूम, अच्छी सेवा और परिवार, बिजनेस व छोटे ठहराव के लिए पटना की सुविधाजनक लोकेशन मिलती है।",
              }}
            />
          </p>
          <a className="text-link" href="/about">
            <T text={{ en: "Explore About", hi: "परिचय देखें" }} />
          </a>
        </div>
        <div className="visual-stack">
          <img src="/images/gallery-lobby.png" alt="Premium reception lobby" />
          <img src="/images/deluxe-room.png" alt="Deluxe guest room" />
          <div className="visual-note">
            <BadgeCheck size={22} />
            <T
              text={{
                en: "Clean rooms, calm lobby and direct booking support.",
                hi: "साफ कमरे, शांत लॉबी और सीधा बुकिंग सपोर्ट।",
              }}
            />
          </div>
        </div>
      </section>

      <section className="section room-preview-section premium-panel">
        <div className="section-heading left">
          <p className="eyebrow">
            <T text={{ en: "Signature Rooms", hi: "सिग्नेचर रूम" }} />
          </p>
          <h2>
            <T text={{ en: "Choose a refined stay", hi: "अपना बेहतर ठहराव चुनें" }} />
          </h2>
        </div>
        <div className="room-preview-grid">
          {rooms.map((room) => (
            <a className="room-preview" href="/rooms" key={room.name.en}>
              <img src={room.image} alt={room.name.en} />
              <div>
                <BedDouble size={22} />
                <h3>
                  <T text={room.name} />
                </h3>
                <p>
                  {room.price} / <T text={room.per} />
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="section testimonial-strip">
        <div>
          <p className="eyebrow">
            <T text={{ en: "Guest Notes", hi: "गेस्ट रिव्यू" }} />
          </p>
          <h2>
            <T
              text={{
                en: "Trusted for clean rooms and quick support.",
                hi: "साफ कमरे और तेज सहायता के लिए भरोसेमंद।",
              }}
            />
          </h2>
        </div>
        <div className="review-row">
          {reviews.map((review) => (
            <article className="review-card" key={review.name}>
              <span className="review-stars">
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
              </span>
              <p>
                <T text={review.text} />
              </p>
              <strong>{review.name}</strong>
            </article>
          ))}
        </div>
      </section>

      <ReviewBox />

      <section className="final-cta">
        <p className="eyebrow">
          <T text={{ en: "Ready to Book?", hi: "बुकिंग के लिए तैयार?" }} />
        </p>
        <h2>
          <T text={{ en: "Reserve your room today.", hi: "आज ही अपना कमरा बुक करें।" }} />
        </h2>
        <div className="hero-buttons">
          <a className="gold-button" href={whatsappLink}>
            <CalendarCheck size={18} strokeWidth={2.5} />
            <T text={{ en: "Book on WhatsApp", hi: "WhatsApp पर बुक करें" }} />
          </a>
          <a className="outline-button" href="/rooms">
            <T text={{ en: "View Rooms", hi: "रूम देखें" }} />
          </a>
        </div>
      </section>

      <Footer credit="full" />
      <FloatingWhatsApp />
    </main>
  );
}
