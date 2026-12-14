import { redirect } from "next/navigation";

// Gift lessons are no longer sold. Old links (ads, posts) go to Piano
// Lessons; /gift/card stays so past buyers can still print their card.
export default function Gift() {
  redirect("/piano-lessons");
}
