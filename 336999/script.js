// Block right click
document.addEventListener("contextmenu", (e) => {
  e.preventDefault();
}, { capture: true });

// Block common shortcuts
document.addEventListener("keydown", (e) => {
  const key = (e.key || "").toLowerCase();
  const ctrlOrCmd = e.ctrlKey || e.metaKey;

  // F12
  if (e.key === "F12") {
    e.preventDefault();
    e.stopPropagation();
    return false;
  }

  // Ctrl/Cmd + Shift + I (DevTools)
  if (ctrlOrCmd && e.shiftKey && key === "i") {
    e.preventDefault();
    e.stopPropagation();
    return false;
  }

  // Ctrl/Cmd + Shift + J (Console)
  if (ctrlOrCmd && e.shiftKey && key === "j") {
    e.preventDefault();
    e.stopPropagation();
    return false;
  }

  // Ctrl/Cmd + Shift + C (Inspect)
  if (ctrlOrCmd && e.shiftKey && key === "c") {
    e.preventDefault();
    e.stopPropagation();
    return false;
  }

  // Ctrl/Cmd + U (View source)
  if (ctrlOrCmd && key === "u") {
    e.preventDefault();
    e.stopPropagation();
    return false;
  }

  // Ctrl/Cmd + S (Save)
  if (ctrlOrCmd && key === "s") {
    e.preventDefault();
    e.stopPropagation();
    return false;
  }
}, { capture: true });

// bloqueia arrastar imagens/links
document.addEventListener("dragstart", (e) => {
  const t = e.target;
  if (t && (t.tagName === "IMG" || t.tagName === "A")) e.preventDefault();
}, { capture: true });

// bloqueia clique direito só em imagens (opcional)
document.addEventListener("contextmenu", (e) => {
  const t = e.target;
  if (t && t.tagName === "IMG") e.preventDefault();
}, { capture: true });
