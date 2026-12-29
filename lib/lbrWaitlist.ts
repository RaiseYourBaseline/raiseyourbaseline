export const LBR_OPEN_WAITLIST_EVENT = "lbr:open-waitlist";

export function openLbrWaitlist() {
  window.dispatchEvent(new Event(LBR_OPEN_WAITLIST_EVENT));
}
