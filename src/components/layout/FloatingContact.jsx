import { useEffect, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "../../data/siteData";

export default function FloatingContact() {
  const [enquiryVisible, setEnquiryVisible] = useState(false);
  const phoneNumber = siteConfig.phone.replace(/[^\d+]/g, "");
  const phoneDigits = phoneNumber.replace(/\D/g, "");

  useEffect(() => {
    const enquirySection = document.querySelector("#enquire");
    if (!enquirySection) return;

    const observer = new IntersectionObserver(([entry]) => {
      setEnquiryVisible(entry.isIntersecting);
    });
    observer.observe(enquirySection);

    return () => observer.disconnect();
  }, []);

  if (enquiryVisible) return null;

  return (
    <div className="fixed bottom-6 right-4 z-[60] flex flex-col gap-3 xl:hidden">
      <a
        href={`https://wa.me/${phoneDigits}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        title="WhatsApp"
        className="grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
      >
        <MessageCircle size={25} aria-hidden="true" />
      </a>
      <a
        href={`tel:${phoneNumber}`}
        aria-label={`Call us at ${siteConfig.phone}`}
        title="Call"
        className="grid h-14 w-14 place-items-center rounded-full bg-ink text-white shadow-lg transition hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
      >
        <Phone size={23} aria-hidden="true" />
      </a>
    </div>
  );
}