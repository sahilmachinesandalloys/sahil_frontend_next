const KEY = "enquiry-note";

/** Carries a typed detail to the enquiry form without putting it in the address. */
export function saveEnquiryNote(note: string) {
  try {
    sessionStorage.setItem(KEY, note);
  } catch {
    // Storage is off: the form simply opens without the note.
  }
}

export function takeEnquiryNote(): string {
  try {
    const note = sessionStorage.getItem(KEY) ?? "";
    sessionStorage.removeItem(KEY);
    return note;
  } catch {
    return "";
  }
}
