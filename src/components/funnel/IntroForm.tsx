import { CommunityForm } from "@/components/funnel/CommunityForm";
import { INTRO_CALENDAR_URL } from "@/config";
import { INTRO_FIELDS, introPage } from "@/content/funnel";
import { loadBuckets } from "@/funnel/community";

// טופס שיחת ההתאמה ב-/intro. אחרי שליחה מוצלחת עוברים ליומן לקביעת השיחה, עם השם והמייל כבר ממולאים (cal.com קורא name ו-email מהכתובת).
// מי שהגיע מעמוד התודה של המדריך עם ?qualified=1 שולח גם את תשובות הסינון.
export function IntroForm() {
  return (
    <CommunityForm
      source="intro"
      fields={INTRO_FIELDS}
      submitLabel={introPage.submit}
      redirectTo={(payload) => {
        const params = new URLSearchParams({ name: payload.name, email: payload.email });
        return `${INTRO_CALENDAR_URL}?${params.toString()}`;
      }}
      extra={() => {
        if (new URLSearchParams(location.search).get("qualified") !== "1") return {};
        return loadBuckets() ?? {};
      }}
    />
  );
}
