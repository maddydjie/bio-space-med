import { TISSUE_PRESETS, type BioprintingInputs, type CalculationResults } from "@/lib/bioprinting";

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const DOC_STYLES = `
  * { box-sizing: border-box; }
  body { font-family: "Helvetica Neue", Arial, sans-serif; color: #111; margin: 0; padding: 40px; }
  h1 { font-size: 22px; margin: 0; }
  .subtitle { color: #666; font-size: 13px; margin: 4px 0 20px; }
  .divider { border: 0; border-top: 1px solid #ccc; margin: 16px 0; }
  h2 { font-size: 15px; margin: 20px 0 8px; }
  table { width: 100%; border-collapse: collapse; font-size: 13px; }
  td { padding: 6px 8px; border-bottom: 1px solid #eee; }
  td.key { color: #555; width: 45%; }
  td.val { font-variant-numeric: tabular-nums; }
  .msg { margin: 0 0 12px; font-size: 13px; line-height: 1.5; }
  .msg .who { font-weight: 600; }
  footer { margin-top: 28px; color: #999; font-size: 11px; }
  @page { margin: 16mm; }
`;

function wrapDocument(title: string, subtitle: string, body: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(title)}</title>
<style>${DOC_STYLES}</style>
</head>
<body>
<h1>BioSpaceMed AI</h1>
<div class="subtitle">${escapeHtml(subtitle)}</div>
<hr class="divider" />
${body}
<footer>Illustrative research model — not a clinical device. © 2026 BioSpaceMed AI</footer>
</body>
</html>`;
}

function rowsTable(rows: [string, string][]): string {
  const body = rows
    .map(([k, v]) => `<tr><td class="key">${escapeHtml(k)}</td><td class="val">${escapeHtml(v)}</td></tr>`)
    .join("");
  return `<table>${body}</table>`;
}

export function buildCalculationHtml(inputs: BioprintingInputs, results: CalculationResults): string {
  const inputRows: [string, string][] = [
    ["Tissue Type", TISSUE_PRESETS[inputs.tissueType].label],
    ["Bioink Viscosity", `${inputs.viscosity} Pa·s`],
    ["Target Print Size", `${inputs.printSize} mm`],
    ["Nozzle Diameter", `${inputs.nozzleDiameter} µm`],
    ["Temperature", `${inputs.temperature} °C`],
    ["Gravity", `${inputs.gravity} m/s²`],
  ];
  const resultRows: [string, string][] = [
    ["Flow Regime", results.flowRegime],
    ["Bond Number", results.bondNumber.toExponential(3)],
    ["Capillary Number", results.capillaryNumber.toExponential(3)],
    ["Weber Number", results.weberNumber.toExponential(3)],
    ["Reynolds Number", results.reynoldsNumber.toExponential(3)],
    ["Shear Rate", `${results.shearRate.toFixed(1)} 1/s`],
    ["Print Speed", `${results.printSpeed.toFixed(3)} mm/s`],
    ["Extrusion Pressure", `${results.extrusionPressure.toFixed(1)} kPa`],
    ["Cell Viability", `${results.cellViability.toFixed(1)} %`],
    ["Stability", results.stability],
  ];
  const body = `<h2>Input Parameters</h2>${rowsTable(inputRows)}<h2>Results</h2>${rowsTable(resultRows)}`;
  return wrapDocument("Bioprinting Protocol Report", "Bioprinting Protocol Report", body);
}

export function buildChatHtml(messages: ChatMessage[]): string {
  const body = messages
    .map((m) => {
      const who = m.role === "user" ? "You" : "BioSpaceMed AI";
      return `<p class="msg"><span class="who">${who}:</span> ${escapeHtml(m.content)}</p>`;
    })
    .join("");
  return wrapDocument("AI Assistant Transcript", "AI Assistant Transcript", body);
}

/** Render HTML into a hidden iframe and invoke the browser print dialog (Save as PDF). */
function printHtml(html: string): void {
  const iframe = document.createElement("iframe");
  iframe.setAttribute("aria-hidden", "true");
  iframe.style.position = "fixed";
  iframe.style.right = "0";
  iframe.style.bottom = "0";
  iframe.style.width = "0";
  iframe.style.height = "0";
  iframe.style.border = "0";
  document.body.appendChild(iframe);

  const frameDoc = iframe.contentWindow?.document;
  if (!iframe.contentWindow || !frameDoc) {
    document.body.removeChild(iframe);
    throw new Error("Unable to open print view");
  }

  frameDoc.open();
  frameDoc.write(html);
  frameDoc.close();

  const frameWin = iframe.contentWindow;
  const cleanup = () => {
    if (iframe.parentNode) document.body.removeChild(iframe);
  };
  frameWin.onafterprint = cleanup;
  frameWin.focus();
  frameWin.print();
  // Fallback cleanup in case onafterprint never fires (e.g. dialog dismissed).
  setTimeout(cleanup, 60000);
}

export function exportCalculationPdf(inputs: BioprintingInputs, results: CalculationResults): void {
  printHtml(buildCalculationHtml(inputs, results));
}

export function exportChatPdf(messages: ChatMessage[]): void {
  printHtml(buildChatHtml(messages));
}
