import { CommunityForm } from "@/components/funnel/CommunityForm";
import { INTRO_CALENDAR_URL } from "@/config";
import { INTRO_FIELDS, introPage } from "@/content/funnel";
import { loadBuckets } from "@/funnel/community";

// טופס שיחת ההתאמה ב-/intro. אחרי שליחה מוצלחת עוברים ליומן לקביעת השיחה.
// מי שהגיע מעמוד התודה של המדריך עם ?qualified=1 שולח גם את תשובות הסינון.
export function IntroForm() {
  return (
    <CommunityForm
      source="intro"
      fields={INTRO_FIELDS}
      submitLabel={introPage.submit}
      redirectTo={INTRO_CALENDAR_URL}
      extra={() => {
        if (new URLSearchParams(location.search).get("qualified") !== "1") return {};
        return loadBuckets() ?? {};
      }}
    />
  );
}
