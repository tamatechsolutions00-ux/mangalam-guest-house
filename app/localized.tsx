import type { LocalText } from "./site-data";

export function T({
  text,
  className = "",
}: {
  text: LocalText;
  className?: string;
}) {
  return (
    <>
      <span className={`lang lang-en ${className}`}>{text.en}</span>
      <span className={`lang lang-hi ${className}`}>{text.hi}</span>
    </>
  );
}

export const labels = {
  brandSub: { en: "Guest House", hi: "गेस्ट हाउस" },
  call: { en: "Call", hi: "कॉल करें" },
  bookNow: { en: "Book Now", hi: "बुक करें" },
  bookRoom: { en: "Book Your Room", hi: "कमरा बुक करें" },
  callNow: { en: "Call Now", hi: "अभी कॉल करें" },
  language: { en: "Language", hi: "भाषा" },
  theme: { en: "Theme", hi: "रंग" },
  owner: { en: "Owner", hi: "मालिक" },
  caretaker: { en: "Hotel Take Care", hi: "होटल देखभाल" },
  websiteBy: { en: "Website by", hi: "वेबसाइट डिजाइन" },
  address: { en: "Address", hi: "पता" },
  mobile: { en: "Mob.", hi: "मोबाइल" },
};
