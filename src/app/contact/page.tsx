import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Contact | Mowj Music Academy",
  description:
    "Get in touch with Mowj Music Academy to start private piano lessons — online (US & Canada) or in-studio (Echo Park, Los Angeles).",
};

export default function Contact() {
  return (
    <>
      <Hero>
        <h1 className="font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-5xl md:text-6xl">
          Contact
        </h1>
      </Hero>

      <Reveal>
        <section className="bg-white text-black">
          <div className="mx-auto max-w-2xl px-6 py-16 md:py-24">
            <div className="text-center">
              <h2 className="section-title font-display font-extrabold uppercase tracking-tight">
                Begin Your Piano Journey
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-black/80 sm:text-lg">
                Fill out the form below and we&rsquo;ll reach out within a day
                to talk through your goals, answer any questions and set your
                weekly lesson time.
              </p>
            </div>

            <div className="mt-12">
              <ContactForm />
            </div>
          </div>
        </section>
      </Reveal>
    </>
  );
}
