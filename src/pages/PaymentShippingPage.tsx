import { useEffect } from "react";
import { motion } from "framer-motion";
import PaymentLogos from "../components/PaymentLogos";

const easing: [number, number, number, number] = [0.16, 1, 0.3, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easing },
  },
};

type PolicySection = {
  id: string;
  title: string;
  lines: React.ReactNode[];
  footer?: React.ReactNode;
};

const POLICY_SECTIONS: PolicySection[] = [
  {
    id: "payment",
    title: "Payment Methods & Security",
    lines: [
      "We accept all major credit cards (Visa, Mastercard, Amex), Apple Pay, Google Pay, and Crypto securely processed through Stripe.",
      "All transactions are protected by industry-standard SSL encryption, and your payment details are never stored on our servers.",
      "Prices are listed in CAD, and applicable taxes or duties are clearly displayed before you finalize your checkout.",
    ],
    footer: (
      <div className="pt-3">
        <PaymentLogos />
      </div>
    ),
  },
  {
    id: "packaging",
    title: "Packaging & Handling",
    lines: [
      "Every artwork and print is personally inspected, signed, and hand-packaged with care.",
      "We prioritize eco-friendly, recyclable, and acid-free protective materials to minimize environmental impact.",
      "Standard orders are processed and dispatched from our studio in British Columbia within 3 to 5 business days.",
    ],
  },
  {
    id: "shipping",
    title: "Shipping & Delivery",
    lines: [
      "We ship worldwide using trusted carriers like Canada Post and FedEx. All purchases over $100 CAD qualify for free global delivery.",
      "For orders under $100 CAD, we offer a $15 CAD flat rate for North America and $35 CAD flat rate for the rest of the world.",
      "Domestic delivery within North America typically takes 3 to 7 business days, while international shipping requires 7 to 14 business days.",
      "A shipping confirmation email containing your tracking number is sent as soon as your package is dispatched.",
    ],
  },
  {
    id: "refund-policy",
    title: "Return & Refund Policy",
    lines: [
      "Original works and prints can be returned within 14 days of delivery for a full refund, including shipping costs, GST, and any import duties.",
      "Pieces must be returned in their original condition and packaging.",
      <>
        If your order arrives damaged or goes missing in transit, email{" "}
        <a
          href="mailto:surnoorsingh@gmail.com"
          className="underline underline-offset-2 text-black hover:opacity-70 transition-opacity"
        >
          surnoorsingh@gmail.com
        </a>{" "}
        within 7 days with photos and we'll replace it or refund you in full, with return shipping on us.
      </>,
      "Refunds are issued to your original payment method within 5 to 7 business days once the work arrives back at the studio.",
    ],
  },
  {
    id: "privacy",
    title: "Ethics & Privacy",
    lines: [
      "We operate with full pricing transparency and ensure no hidden fees are added during your purchase.",
      "We respect your privacy and will never sell or misuse your contact details.",
    ],
  },
  {
    id: "ai-disclosure",
    title: "AI Disclosure",
    lines: [
      "Every painting, drawing, and print on this site is created entirely by hand by Surnoor Sembhi.",
      "AI tools, including Google's AI, are used to help build, maintain, and run this website.",
    ],
  },
  {
    id: "ai-disclosure",
    title: "AI Disclosure",
    lines: [
      "Every painting, drawing, and print on this site is created entirely by hand by Surnoor Sembhi.",
      "AI tools, including Google's AI, are used to help build, maintain, and run this website.",
    ],
  },
];

export default function PaymentShippingPage() {
  useEffect(() => {
    document.title = "Payment, Shipping & Refunds — Surnoor Sembhi";
    if (window.location.hash) {
      const target = document.getElementById(window.location.hash.replace("#", ""));
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: "smooth" }), 100);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <main className="min-h-screen bg-background pt-12 md:pt-16 pb-24 swiss-container font-sans text-black">
      <div className="swiss-grid">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="col-span-full lg:col-span-8 space-y-12"
        >
          {/* Heading 1 */}
          <div className="space-y-4">
            <h1 className="font-sans text-3xl md:text-4xl font-normal tracking-wide uppercase text-black">
              Payment, Shipping & Refunds
            </h1>
            <p className="font-sans text-[20px] font-normal leading-relaxed text-black">
              Clear, straightforward terms for every order, covering payment security, packaging, shipping timelines, and 14-day returns.
            </p>
          </div>

          {/* Heading 2 + Body sections */}
          <div className="space-y-10">
            {POLICY_SECTIONS.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-24 space-y-3">
                <h2 className="font-sans text-[22px] font-medium tracking-[0.06em] uppercase text-black">
                  {section.title}
                </h2>

                <div className="space-y-3 font-sans text-[20px] font-normal leading-relaxed text-black">
                  {section.lines.map((line, idx) => (
                    <p key={idx}>{line}</p>
                  ))}
                </div>

                {section.footer}
              </section>
            ))}
          </div>

          {/* Contact Note */}
          <div className="pt-4 space-y-2 font-sans text-[20px] font-normal text-black">
            <p>Have questions about your order or shipping requirements?</p>
            <a
              href="/contact"
              className="inline-block text-sm uppercase tracking-[0.15em] underline underline-offset-4 text-black hover:opacity-70 transition-opacity"
            >
              Contact the Studio
            </a>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
