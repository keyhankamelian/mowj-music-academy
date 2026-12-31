import ImageBox from "@/components/ImageBox";

/** The Echo Park studio, shown on the in-studio landing page. */
export default function Studio() {
  return (
    <section className="bg-white text-black">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:gap-16 md:py-24">
        <div className="mx-auto w-full max-w-md">
          <ImageBox
            src="/images/studio.jpg"
            alt="Upright piano by a large window in the Echo Park studio"
            label="Studio photo"
            className="aspect-[3/4] w-full rounded-2xl grayscale"
          />
        </div>

        <div className="text-center">
          <h2 className="section-title font-display font-extrabold uppercase tracking-tight">
            The Studio
          </h2>
          <div className="mx-auto mt-8 max-w-md space-y-6 text-base leading-relaxed text-black/80 sm:text-lg">
            <p>
              Lessons take place in a calm, light-filled private studio in Echo
              Park, Los Angeles: a quiet room with a piano, plenty of sheet
              music, and nothing to rush you.
            </p>
            <p>
              Close to Silver Lake, Los Feliz, Downtown LA and Highland Park,
              with plenty of street parking nearby. The studio address is
              shared when you book your first lesson.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
