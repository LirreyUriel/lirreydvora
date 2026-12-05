import { CommunityForm } from "@/components/funnel/CommunityForm";
import { INTRO_FIELDS, introPage } from "@/content/funnel";
import { loadBuckets } from "@/funnel/community";

// טופס "בואו נבדוק אם זה מתאים": אותו רכיב בעמוד הראשי (source "contact") וב-/intro (source "intro").
// מי שהגיע מעמוד התודה של המדריך עם ?qualified=1 שולח גם את תשובות הסינון.
export function IntroForm({ source }: { source: "intro" | "contact" }) {
  return (
    <CommunityForm
      source={source}
      fields={INTRO_FIELDS}
      submitLabel={introPage.submit}
      successMessage={introPage.success}
      extra={() => {
        if (new URLSearchParams(location.search).get("qualified") !== "1") return {};
        return loadBuckets() ?? {};
      }}
    />
  );
}
