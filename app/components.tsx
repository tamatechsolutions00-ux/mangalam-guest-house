import type { ReactNode } from "react";
import {
  Bath,
  BedDouble,
  Building2,
  CalendarCheck,
  Car,
  Headphones,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Utensils,
  UserRound,
  Wifi,
} from "lucide-react";
import { labels, T } from "./localized";
import { navItems, phonePrimary, whatsappLink, type LocalText } from "./site-data";
import { SitePreferences } from "./preferences";

export function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="Mangalm Guest House home">
        <span className="brand-mark">M</span>
        <span>
          <strong>
            <T text={{ en: "Mangalm", hi: "मंगलम" }} />
          </strong>
          <small>
            <T text={labels.brandSub} />
          </small>
        </span>
      </a>

      <nav className="nav" aria-label="Primary navigation">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>
            <T text={item.label} />
          </a>
        ))}
      </nav>

      <div className="header-actions">
        <SitePreferences />
        <a className="phone-link" href={`tel:${phonePrimary}`}>
          <PhoneCall size={15} strokeWidth={2.4} />
          {phonePrimary}
        </a>
        <a className="gold-button compact" href={whatsappLink}>
          <CalendarCheck size={15} strokeWidth={2.5} />
          <T text={labels.bookNow} />
        </a>
      </div>
    </header>
  );
}

export function Footer({ credit = "compact" }: { credit?: "compact" | "full" }) {
  return (
    <footer className={`footer footer-${credit}`}>
      <div className="footer-brand">
        <strong>
          <T text={{ en: "Mangalm Guest House", hi: "मंगलम गेस्ट हाउस" }} />
        </strong>
        <p>
          <T
            text={{
              en: "Comfortable stay, affordable price and friendly service in Patna.",
              hi: "पटना में आरामदायक ठहराव, किफायती कीमत और मित्रवत सेवा।",
            }}
          />
        </p>
      </div>
      <div className="footer-links">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>
            <T text={item.label} />
          </a>
        ))}
      </div>
      <div className="footer-meta">
        <span>
          <T text={labels.owner} />:{" "}
          <T text={{ en: "Indrajit Singh", hi: "इंद्रजीत सिंह" }} />
        </span>
        <span>
          <T text={labels.caretaker} />:{" "}
          <T text={{ en: "Vikash Ji", hi: "विकाश जी" }} />
        </span>
      </div>
      {credit === "full" ? (
        <section className="credit-patch" aria-label="Website credit details">
          <div className="credit-title">
            <Building2 size={24} strokeWidth={2.3} />
            <div>
              <span>
                <T text={labels.websiteBy} />
              </span>
              <strong>TAMA TECH SOLUTION & RESEARCH CENTRE</strong>
            </div>
          </div>
          <div className="credit-grid">
            <p>
              <PhoneCall size={17} />
              <T text={labels.mobile} /> 8603388869, 8603521086
            </p>
            <p>
              <Mail size={17} />
              tamatechsolutions00@gmail.com
            </p>
            <p>
              <MapPin size={17} />
              <T text={labels.address} />:{" "}
              <T
                text={{
                  en: "Saraswati Lane, West Lohanipur, Patna",
                  hi: "सरस्वती लेन, वेस्ट लोहानीपुर, पटना",
                }}
              />
            </p>
            <p>
              <Sparkles size={17} />
              <T
                text={{
                  en: "Website design, research and digital support",
                  hi: "वेबसाइट डिजाइन, रिसर्च और डिजिटल सपोर्ट",
                }}
              />
            </p>
          </div>
        </section>
      ) : null}
    </footer>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      className="whatsapp-float"
      href={whatsappLink}
      aria-label="Book on WhatsApp"
    >
      <MessageCircle size={28} strokeWidth={2.5} />
    </a>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

export function FacilityIcon({ name }: { name: string }) {
  const props = { size: 25, strokeWidth: 2.2 };

  if (name === "ac") return <Snowflake {...props} />;
  if (name === "wifi") return <Wifi {...props} />;
  if (name === "parking") return <Car {...props} />;
  if (name === "help") return <Headphones {...props} />;
  if (name === "bathroom") return <Bath {...props} />;
  if (name === "service") return <Utensils {...props} />;
  if (name === "safe") return <ShieldCheck {...props} />;
  if (name === "room") return <BedDouble {...props} />;
  return <Sparkles {...props} />;
}

export function PageHero({
  eyebrow,
  title,
  copy,
  image,
}: {
  eyebrow: LocalText;
  title: LocalText;
  copy: LocalText;
  image: string;
}) {
  return (
    <section className="page-hero">
      <img src={image} alt="" className="hero-image" />
      <div className="page-hero-shade" />
      <div className="page-hero-content">
        <p className="eyebrow">
          <T text={eyebrow} />
        </p>
        <h1>
          <T text={title} />
        </h1>
        <p>
          <T text={copy} />
        </p>
      </div>
    </section>
  );
}
