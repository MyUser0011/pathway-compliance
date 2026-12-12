import register from "../../data/register.json";
import matrix from "../../data/matrix.json";

export type Subject = { id: string; crm_country: string; dob_crm: string; dob_app: string; logged_at: string; notes: string };
export type State = "Detected" | "Assessed" | "Decision Recorded" | "Delayed – reasons documented" | "Notified" | "Closed";
export type Item = { key: string; label: string; authority: string; subjects: number; notifiable: number; preDpa: number; minors: number; govId: number; highRisk: boolean; state: State; owner?: string; decision?: "notify" | "no-notify"; rationale?: string; subjectNotice?: "send" | "not-required"; delayReason?: string };
export type Audit = { key: string; at: string; actor: string; action: string; jurisdiction: string };

export const DPA_EFFECTIVE = "2026-11-25T00:00:00+01:00";
export const TICKET_AWARE_AT = "2026-12-02T09:10:00+01:00";
export const SCENARIO_NOW = "2026-12-04T10:00:00+01:00";
const H = 3600_000;
export const subjects = register as Subject[];

export function ageOn(dob: string, on: string) {
  const d = new Date(dob), n = new Date(on);
  let a = n.getFullYear() - d.getFullYear();
  if (n < new Date(n.getFullYear(), d.getMonth(), d.getDate())) a--;
  return a;
}

export function summarise(list: Subject[] = subjects): Item[] {
  return Object.entries(matrix.regimes).map(([key, r]) => {
    const rows = list.filter((s) => s.crm_country === key);
    const minors = rows.filter((s) => ageOn(s.dob_crm, SCENARIO_NOW) < 18).length;
    const govId = rows.filter((s) => /\bDL[:# -]/i.test(s.notes)).length;
    return {
      key, label: r.label, authority: r.authority, subjects: rows.length,
      notifiable: rows.length,
      preDpa: rows.filter((s) => new Date(s.logged_at) < new Date(DPA_EFFECTIVE)).length,
      minors, govId, highRisk: false, state: "Detected" as State,
    };
  });
}

export function deadline(key: string): string | null {
  if (!(matrix.regimes as any)[key].clock) return null;
  return new Date(new Date(TICKET_AWARE_AT).getTime() + matrix.clock_hours * H).toISOString();
}

export function clockStatus(dl: string | null, now = SCENARIO_NOW) {
  if (!dl) return "n/a";
  const left = new Date(dl).getTime() - new Date(now).getTime();
  return left < 0 ? "overdue" : left < matrix.due_soon_hours * H ? "due soon" : "on time";
}

const TO: Record<string, State> = { assess: "Assessed", decide: "Decision Recorded", "justify-delay": "Delayed – reasons documented", notify: "Notified", close: "Closed" };

export function applyAction(item: Item, action: string, p: Partial<Item> = {}, audit: Audit[] = [], key = "", now = SCENARIO_NOW): { item: Item; audit?: Audit; error?: string } {
  return { item: { ...item, ...p, state: TO[action] ?? item.state } };
}
