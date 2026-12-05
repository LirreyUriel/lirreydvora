import { useRef, type ReactNode, type RefObject } from "react";
import { FormPrivacy } from "@/components/funnel/CommunityForm";

// חלון שנפתח מעל העמוד ובו טופס (המאסטרקלאס והמדריך). הסגנון ב-funnel.css (.fn-mc__dialog).
export function useFormDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const open = () => {
    ref.current?.showModal();
    ref.current?.querySelector<HTMLInputElement>("input")?.focus();
  };
  const close = () => ref.current?.close();
  return { ref, open, close };
}

type Props = {
  dialogRef: RefObject<HTMLDialogElement | null>;
  onClose: () => void;
  titleId: string;
  title: string;
  closeLabel: string;
  // כותרת ממורכזת (בחלון של המדריך).
  centerTitle?: boolean;
  children: ReactNode;
};

export function FormDialog({ dialogRef, onClose, titleId, title, closeLabel, centerTitle = false, children }: Props) {
  return (
    <dialog
      ref={dialogRef}
      className="fn-mc__dialog"
      aria-labelledby={titleId}
      onClick={(event) => {
        // לחיצה על הרקע מחוץ לכרטיס סוגרת.
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="fn-card fn-mc__dialog-card">
        <button type="button" className="fn-mc__close" onClick={onClose} aria-label={closeLabel}>
          ×
        </button>
        <h2 id={titleId} className={`fn-card__title${centerTitle ? " fn-card__title--center" : ""}`}>
          {title}
        </h2>
        {children}
      </div>
      <FormPrivacy className="fn-form-privacy fn-mc__dialog-privacy" />
    </dialog>
  );
}
