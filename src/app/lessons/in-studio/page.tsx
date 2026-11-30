import type { Metadata } from "next";
import LessonLandingPage from "@/components/LessonLandingPage";

// Landing page for the in-studio Meta campaign.
export const metadata: Metadata = {
  title: "In-Studio Piano Lessons in Echo Park | Mowj Music Academy",
  description:
    "Private, one-on-one piano lessons in Echo Park, Los Angeles, for all ages, levels and styles. Start with 4 private lessons for $350.",
};

// Re-render hourly so the Starter Package ends on its own.
export const revalidate = 3600;

export default function InStudioLessons() {
  return (
    <LessonLandingPage
      eyebrow="In-Studio · Los Angeles"
      title="Private Piano Lessons in Echo Park"
      intro="One-on-one lessons for all ages, levels and styles, in a calm, light-filled studio. Whether you’re just starting or coming back to the keys, you’ll pick up right where you are."
      highlights={[
        {
          title: "Steinway Educational Partner",
          text: "Over 100 students mentored, with training in classical, jazz and contemporary styles.",
        },
        {
          title: "All Ages & Levels",
          text: "From first-time beginners and young students to adults returning to the keys.",
        },
        {
          title: "Built Around You",
          text: "Every lesson is shaped around your goals, the music you love and the way you learn.",
        },
      ]}
      format="in-studio"
      lessonFormat="In-Studio (Echo Park)"
      bookText="Fill out the form and we’ll reach out within a day to set your weekly lesson time at the Echo Park studio."
    />
  );
}
