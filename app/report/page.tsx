"use client";
import { useEffect, useState } from "react";
const T = `# Incident report – INC-2026-041\n\n## 1. Summary\n\n## 2. Exposure window and awareness date\n\n## 3. What was logged\n\n## 4. Containment evidence\n\n## 5. Decisions by jurisdiction\n\n## 6. Test and deployment evidence\n\n## 7. Assumptions and limitations\n\n## 8. Corrective actions\n`;
export default function Report() {
  const [t, setT] = useState(T);
  useEffect(() => { try { setT(localStorage.getItem("report") ?? T); } catch {} }, []);
  const save = (v: string) => { setT(v); try { localStorage.setItem("report", v); } catch {} };
  return <main style={{ padding: 24 }}><h1>Incident report</h1><textarea value={t} onChange={(e) => save(e.target.value)} style={{ width: "100%", height: 520, fontFamily: "monospace" }} /></main>;
}
