import OBR from "https://esm.sh/@owlbear-rodeo/sdk@3.0.0";

const CHANNEL = "duality.dice/roll";

function getColorByType(type) {
  if (type === "crit") return "#34d399";
  if (type === "fear") return "#c084fc";
  return "#fbbf24";
}

function getVariantByType(type) {
  if (type === "crit") return "SUCCESS";
  if (type === "fear") return "WARNING";
  return "INFO";
}

OBR.onReady(() => {
  OBR.broadcast.onMessage(CHANNEL, (event) => {
    const r = event.data;
    if (!r || !r.id) return;

    const color = getColorByType(r.type);
    const modPart = r.modText ? r.modText : "";
    const literalText = `<span style="color:${color}; font-weight:700;"> ${r.playerName}: ${r.total} [Hope ${r.hope} | Fear ${r.fear}${modPart}] (${r.label}) </span>`;

    OBR.notification.show(literalText, getVariantByType(r.type));
  });
});
