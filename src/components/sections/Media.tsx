/* eslint-disable @next/next/no-img-element */

const audioTracks = [
  {
    src: "/media/journey.mp3",
    title: "Journey",
    credit: "Performed by Keyhan Kamelian",
  },
  {
    src: "/media/fantasie-impromptu.mp3",
    title: "Fantasie Impromptu",
    credit: "Chopin — Performed by Keyhan Kamelian",
  },
];

export default function Media() {
  return (
    <section className="bg-white text-black">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <h2 className="section-title text-center font-display font-extrabold uppercase tracking-tight">
          Media
        </h2>

        {/* Audio */}
        <div className="mx-auto mt-14 grid max-w-4xl gap-8 md:grid-cols-2">
          {audioTracks.map((track) => (
            <figure
              key={track.src}
              className="rounded-2xl border border-black/10 bg-neutral-50 p-6"
            >
              <figcaption className="mb-4">
                <span className="font-display text-2xl font-bold">
                  {track.title}
                </span>
                <span className="ml-2 text-sm text-black/70">
                  {track.credit}
                </span>
              </figcaption>
              <audio controls preload="none" className="w-full">
                <source src={track.src} type="audio/mpeg" />
                Your browser does not support the audio element.
              </audio>
            </figure>
          ))}
        </div>

        {/* Videos with a photo in between */}
        <div className="mt-10 grid items-start gap-6 md:grid-cols-3">
          <figure>
            <video
              controls
              preload="metadata"
              playsInline
              className="w-full rounded-2xl bg-black"
            >
              <source src="/media/dhruv-tragedy.mp4" type="video/mp4" />
              Your browser does not support the video element.
            </video>
            <figcaption className="mt-3 text-center text-sm text-black/70">
              Dhruv &mdash; &ldquo;Tragedy&rdquo; (Jimmy Kimmel Live)
            </figcaption>
          </figure>

          <figure>
            <div className="overflow-hidden rounded-2xl">
              <img
                src="/media/media-photo.png"
                alt="Keyhan Kamelian performing live at The Roxy on the Fiji Blue US tour"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-center text-sm text-black/70">
              Fiji Blue US Tour &mdash; The Roxy
            </figcaption>
          </figure>

          <figure>
            <video
              controls
              preload="metadata"
              playsInline
              className="w-full rounded-2xl bg-black"
            >
              <source src="/media/sia-helium.mp4" type="video/mp4" />
              Your browser does not support the video element.
            </video>
            <figcaption className="mt-3 text-center text-sm text-black/70">
              Sia &mdash; &ldquo;Helium&rdquo; (feat. Stephanie James)
            </figcaption>
          </figure>
        </div>

        <figure className="mx-auto mt-10 max-w-4xl">
          <div className="overflow-hidden rounded-2xl">
            <img
              src="/media/carnegie-hall.jpg"
              alt="Keyhan Kamelian at the piano accompanying Bella Dorian on stage at Carnegie Hall"
              loading="lazy"
              width={1600}
              height={1066}
              className="h-auto w-full"
            />
          </div>
          <figcaption className="mt-3 text-center text-sm text-black/70">
            With Bella Dorian &mdash; Carnegie Hall, 2017
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
