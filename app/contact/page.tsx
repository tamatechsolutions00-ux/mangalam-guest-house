import { PageHero, PageShell } from "../components";
import { labels, T } from "../localized";
import {
  googleMapsEmbed,
  googleMapsLink,
  guestAddress,
  phonePrimary,
  phoneSecondary,
  whatsappLink,
} from "../site-data";

export default function ContactPage() {
  return (
    <PageShell>
      <main>
        <PageHero
          eyebrow={{ en: "Contact", hi: "संपर्क" }}
          title={{
            en: "Book directly with Mangalm Guest House",
            hi: "मंगलम गेस्ट हाउस में सीधे बुक करें",
          }}
          copy={{
            en: "Call or message us for room availability, tariff details and directions to the property.",
            hi: "रूम उपलब्धता, किराया और लोकेशन के लिए हमें कॉल या मैसेज करें।",
          }}
          image="/images/hero-hotel.png"
        />

        <section className="section contact-page">
          <div className="contact-panel">
            <p className="eyebrow">
              <T text={{ en: "Contact Info", hi: "संपर्क जानकारी" }} />
            </p>
            <h2>
              <T text={{ en: "Reach us anytime", hi: "कभी भी संपर्क करें" }} />
            </h2>
            <address>
              <T text={guestAddress} />
            </address>
            <div className="contact-stack">
              <a href={`tel:${phonePrimary}`}>{phonePrimary}</a>
              <a href={`tel:${phoneSecondary}`}>{phoneSecondary}</a>
              <a href={whatsappLink}>
                <T text={{ en: "Book on WhatsApp", hi: "WhatsApp पर बुक करें" }} />
              </a>
              <a href={googleMapsLink} target="_blank" rel="noreferrer">
                <T text={{ en: "Open Google Map", hi: "Google Map खोलें" }} />
              </a>
            </div>
          </div>

          <form className="message-form">
            <p className="eyebrow">
              <T text={{ en: "Send a Message", hi: "मैसेज भेजें" }} />
            </p>
            <label>
              <T text={{ en: "Your Name", hi: "आपका नाम" }} />
              <input type="text" name="name" />
            </label>
            <label>
              <T text={{ en: "Mobile Number", hi: "मोबाइल नंबर" }} />
              <input type="tel" name="mobile" />
            </label>
            <label>
              <T text={{ en: "Message", hi: "मैसेज" }} />
              <textarea name="message" rows={5} />
            </label>
            <a className="gold-button form-button" href={whatsappLink}>
              <T text={{ en: "Send on WhatsApp", hi: "WhatsApp पर भेजें" }} />
            </a>
          </form>

          <div className="map-card contact-map">
            <iframe
              title="Mangalm Guest House location map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={googleMapsEmbed}
            />
            <a className="map-open-button" href={googleMapsLink} target="_blank" rel="noreferrer">
              <T text={{ en: "Open Location", hi: "लोकेशन खोलें" }} />
            </a>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
