const SUBJECTS = [
  { name: "Programming Fundamentals", code: "CS-101", accent: "#4c1d95" },
  { name: "Web & UI Engineering", code: "CS-102", accent: "#0f766e" },
  { name: "Database Systems", code: "CS-103", accent: "#1d4ed8" },
  { name: "AI & Data Basics", code: "CS-104", accent: "#7e22ce" },
  { name: "Cybersecurity Essentials", code: "CS-105", accent: "#b45309" }
];

const MAX_MARKS_PER_SUBJECT = 100;
const PASS_MARK = 40;
const MIN_PASS_PERCENTAGE = 50;

let generatedCard = null;

function cleanTitleName(text) {
  return String(text || "")
    .replace(/[<>]/g, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map(function (word) {
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");
}

function getLetterGrade(pct) {
  if (pct >= 90) return "A+";
  if (pct >= 80) return "A";
  if (pct >= 70) return "B";
  if (pct >= 60) return "C";
  if (pct >= 50) return "D";
  return "Fail";
}

function escapeText(str) {
  const el = document.createElement("span");
  el.textContent = String(str);
  return el.innerHTML;
}

function getSubjectBookSvg(accentColor, isFailed) {
  const fill = isFailed ? "#dc2626" : accentColor;
  return (
    '<svg class="book-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
    '<rect x="3" y="4" width="18" height="16" rx="3" fill="' + fill + '" fill-opacity="0.12" stroke="' + fill + '" stroke-width="1.6"/>' +
    '<path d="M7.5 7.5H11C11.55 7.5 12 7.95 12 8.5V17.5C12 17.1 11.65 16.8 11.25 16.8H7.5V7.5Z" fill="' + fill + '"/>' +
    '<path d="M16.5 7.5H13C12.45 7.5 12 7.95 12 8.5V17.5C12 17.1 12.35 16.8 12.75 16.8H16.5V7.5Z" fill="' + fill + '" fill-opacity="0.65"/>' +
    "</svg>"
  );
}

function setError(message) {
  const box = document.getElementById("errorBox");
  if (!box) return;
  if (!message) {
    box.textContent = "";
    box.style.display = "none";
  } else {
    box.textContent = message;
    box.style.display = "block";
  }
}

function buildAndRenderCard() {
  setError("");

  const nameInput = document.getElementById("studentName");
  const rollInput = document.getElementById("rollNumber");

  const formattedName = cleanTitleName(nameInput ? nameInput.value : "");
  const roll = rollInput ? String(rollInput.value || "").trim() : "";

  if (!formattedName) {
    setError("Please enter a valid student name.");
    return;
  }

  if (!/^\d{1,15}$/.test(roll)) {
    setError("Roll number must contain digits only (1 to 15 digits).");
    return;
  }

  const marks = [];
  for (let i = 0; i < SUBJECTS.length; i++) {
    const subInput = document.getElementById("sub" + (i + 1));
    const valStr = subInput ? String(subInput.value || "").trim() : "";

    if (valStr === "" || !/^\d+(\.\d{1,2})?$/.test(valStr)) {
      setError("Please enter valid marks (0-100) for " + SUBJECTS[i].name + ".");
      return;
    }

    const num = Number(valStr);
    if (!Number.isFinite(num) || num < 0 || num > 100) {
      setError("Marks for " + SUBJECTS[i].name + " must be between 0 and 100.");
      return;
    }

    marks.push(Number.isInteger(num) ? num : Number(num.toFixed(2)));
  }

  const total = Number(
    marks.reduce(function (sum, n) {
      return sum + n;
    }, 0).toFixed(2)
  );
  const maxTotal = SUBJECTS.length * MAX_MARKS_PER_SUBJECT;
  const percentage = (total / maxTotal) * 100;
  const grade = getLetterGrade(percentage);

  const failedPapers = [];
  marks.forEach(function (m, idx) {
    if (m < PASS_MARK) {
      failedPapers.push(SUBJECTS[idx].name);
    }
  });

  const hasFailedSubject = failedPapers.length > 0;
  const isBelowMinPercent = percentage < MIN_PASS_PERCENTAGE;
  const finalStatus = hasFailedSubject || isBelowMinPercent ? "Fail" : "Pass";

  document.getElementById("outName").textContent = formattedName;
  document.getElementById("outRoll").textContent = roll;

  const tbody = document.getElementById("outRows");
  tbody.innerHTML = SUBJECTS.map(function (subj, i) {
    const m = marks[i];
    const isLow = m < PASS_MARK;
    const pStatus = isLow ? "Fail (<40)" : "Pass";
    const rowClass = isLow ? ' class="row-fail"' : "";
    const badgeClass = isLow ? "paper-badge badge-fail" : "paper-badge badge-pass";

    return (
      "<tr" +
      rowClass +
      ">" +
      "<td>" +
      '<div class="subj-cell">' +
      getSubjectBookSvg(subj.accent, isLow) +
      '<div><div class="subj-title">' +
      escapeText(subj.name) +
      '</div><div class="subj-code">' +
      escapeText(subj.code) +
      " &bull; Pass: 40</div></div>" +
      "</div>" +
      "</td>" +
      '<td class="num-col">' +
      m +
      " / " +
      MAX_MARKS_PER_SUBJECT +
      "</td>" +
      '<td class="status-col"><span class="' +
      badgeClass +
      '">' +
      pStatus +
      "</span></td>" +
      "</tr>"
    );
  }).join("");

  document.getElementById("outTotal").textContent = total + " / " + maxTotal;
  document.getElementById("outPercent").textContent = percentage.toFixed(2) + "%";
  document.getElementById("outGrade").textContent = grade;

  const badge = document.getElementById("statusBadge");
  badge.textContent = finalStatus;
  badge.className = "status-pill " + (finalStatus === "Pass" ? "status-pass" : "status-fail");

  const note = document.getElementById("subjectAnalysis");
  let remark = "";
  if (hasFailedSubject) {
    note.className = "subject-note fail-detail";
    remark =
      percentage >= MIN_PASS_PERCENTAGE
        ? "Result is Fail because at least one subject is below 40 (even though percentage is " +
          percentage.toFixed(2) +
          "%)."
        : "Result is Fail due to subject(s) below 40 and percentage below 50%.";
    note.innerHTML =
      "<strong>Failed Subject(s):</strong> " +
      escapeText(failedPapers.join(", ")) +
      "<br/><span>" +
      escapeText(remark) +
      "</span>";
  } else if (isBelowMinPercent) {
    note.className = "subject-note fail-detail";
    remark = "All subjects are 40 or above, but overall percentage is below 50%. Result is Fail.";
    note.innerHTML =
      "<strong>Failed Subject(s):</strong> None<br/><span>" +
      escapeText(remark) +
      "</span>";
  } else {
    note.className = "subject-note pass-detail";
    remark = "Passed all subjects (>= 40) and achieved overall percentage >= 50%.";
    note.innerHTML =
      "<strong>Failed Subject(s):</strong> None<br/><span>" +
      escapeText(remark) +
      "</span>";
  }

  document.getElementById("downloadHtmlBtn").disabled = false;
  document.getElementById("printPdfBtn").disabled = false;

  generatedCard = {
    name: formattedName,
    roll: roll,
    marks: marks,
    total: total,
    maxTotal: maxTotal,
    percentage: percentage.toFixed(2),
    grade: grade,
    status: finalStatus,
    failedPapers: failedPapers,
    remark: remark
  };
}

function fillDemoCard() {
  document.getElementById("studentName").value = "muhammad israr";
  document.getElementById("rollNumber").value = "2026101";
  document.getElementById("sub1").value = "92";
  document.getElementById("sub2").value = "90";
  document.getElementById("sub3").value = "88";
  document.getElementById("sub4").value = "35";
  document.getElementById("sub5").value = "95";
  buildAndRenderCard();
}

function downloadResultCardHtml() {
  if (!generatedCard) return;
  const d = generatedCard;

  const rows = d.marks
    .map(function (sc, idx) {
      const subj = SUBJECTS[idx];
      const low = sc < PASS_MARK;
      const pStatus = low ? "Fail (<40)" : "Pass";
      const rowBg = low ? "background:#fef2f2;color:#991b1b;font-weight:700;" : "";
      const pillBg = low
        ? "background:#fee2e2;color:#b91c1c;"
        : "background:#dcfce7;color:#15803d;";

      return (
        "<tr style='" +
        rowBg +
        "'>" +
        "<td style='padding:8px 10px;border-bottom:1px solid #e2e8f0;'>" +
        getSubjectBookSvg(subj.accent, low) +
        " <span style='vertical-align:middle;font-weight:600;'>" +
        escapeText(subj.name) +
        "</span> <span style='color:#64748b;font-size:11px;'>(" +
        escapeText(subj.code) +
        ")</span></td>" +
        "<td style='padding:8px 10px;border-bottom:1px solid #e2e8f0;text-align:right;font-weight:600;'>" +
        sc +
        " / 100</td>" +
        "<td style='padding:8px 10px;border-bottom:1px solid #e2e8f0;text-align:right;'><span style='display:inline-block;padding:2px 9px;border-radius:999px;font-size:11px;font-weight:700;" +
        pillBg +
        "'>" +
        pStatus +
        "</span></td>" +
        "</tr>"
      );
    })
    .join("");

  const failedLine =
    d.failedPapers.length > 0 ? escapeText(d.failedPapers.join(", ")) : "None";
  const statusPillStyle =
    d.status === "Pass"
      ? "background:#dcfce7;color:#15803d;border:1px solid #86efac;"
      : "background:#fee2e2;color:#b91c1c;border:1px solid #fca5a5;";
  const noteStyle =
    d.status === "Pass"
      ? "background:#f0fdf4;border:1px solid #bbf7d0;color:#166534;"
      : "background:#fef2f2;border:1px solid #fecaca;color:#991b1b;";

  const htmlDoc =
    "<!DOCTYPE html><html lang='en'><head><meta charset='UTF-8'><title>Result Card - " +
    escapeText(d.name) +
    "</title>" +
    "<style>@page{size:auto;margin:0}body{font-family:'Segoe UI',Arial,sans-serif;background:#ffffff;color:#0f172a;margin:0;padding:12mm}.sheet{max-width:740px;margin:0 auto;border:1.5px solid #cbd5e1;border-radius:12px;overflow:hidden;background:#ffffff;page-break-inside:avoid;break-inside:avoid}.top-strip{height:5px;background:linear-gradient(90deg,#4c1d95 0%,#d97706 50%,#4c1d95 100%)}.top-bar{display:flex;justify-content:space-between;align-items:center;padding:14px 20px;border-bottom:1.5px solid #e2e8f0;background:#f8fafc}.tag{font-size:10.5px;font-weight:700;letter-spacing:0.65px;text-transform:uppercase;color:#4c1d95}.title{margin:2px 0 2px;font-size:19px;font-weight:700;color:#0f172a}.sub{font-size:11.5px;color:#475569}.badge{padding:6px 14px;border-radius:999px;font-size:12px;font-weight:700;" +
    statusPillStyle +
    "}.body{padding:15px 20px}.meta{display:flex;justify-content:space-between;gap:12px;padding:10px 14px;background:#f8fafc;border:1px solid #e2e8f0;border-left:4px solid #4c1d95;border-radius:8px;margin-bottom:14px;font-size:13.5px}.meta small{display:block;font-size:10px;text-transform:uppercase;color:#64748b;font-weight:700;letter-spacing:0.5px}.meta strong{font-size:15px}table{width:100%;border-collapse:collapse;font-size:13px}th{background:#f1f5f9;color:#475569;font-size:11px;text-transform:uppercase;padding:8px 10px;text-align:left;border-top:1px solid #cbd5e1;border-bottom:1.5px solid #cbd5e1}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:14px;text-align:center}.stat{border:1px solid #e2e8f0;border-radius:9px;padding:9px 10px;background:#f8fafc}.stat small{font-size:10.5px;text-transform:uppercase;color:#64748b;font-weight:700}.stat strong{font-size:16px;display:block;margin-top:2px}.note{margin-top:12px;padding:9px 12px;border-radius:8px;font-size:12px;" +
    noteStyle +
    "}.foot{background:#f8fafc;padding:10px 20px;border-top:1.5px solid #e2e8f0;font-size:11.5px;color:#475569;display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px}.book-icon{width:20px;height:20px;vertical-align:middle}</style></head><body>" +
    "<div class='sheet'><div class='top-strip'></div>" +
    "<div class='top-bar'><div><div class='tag'>Free AI-Powered Bootcamp Sahiwal</div><h2 class='title'>Official Student Result Card</h2><div class='sub'>Ministry of IT &amp; Telecom &bull; PSEB &bull; Tech Nation Pakistan</div></div><span class='badge'>" +
    escapeText(d.status) +
    "</span></div>" +
    "<div class='body'>" +
    "<div class='meta'><div><small>Student Name</small><strong>" +
    escapeText(d.name) +
    "</strong></div><div style='text-align:right;'><small>Roll Number</small><strong>" +
    escapeText(d.roll) +
    "</strong></div></div>" +
    "<table><thead><tr><th>Subject</th><th style='text-align:right;'>Marks</th><th style='text-align:right;'>Status</th></tr></thead><tbody>" +
    rows +
    "</tbody></table>" +
    "<div class='stats'><div class='stat'><small>Total Marks</small><strong>" +
    d.total +
    " / " +
    d.maxTotal +
    "</strong></div><div class='stat'><small>Percentage</small><strong>" +
    d.percentage +
    "%</strong></div><div class='stat'><small>Grade</small><strong>" +
    escapeText(d.grade) +
    "</strong></div></div>" +
    "<div class='note'><strong>Failed Subject(s):</strong> " +
    failedLine +
    "<br/><span>" +
    escapeText(d.remark) +
    "</span></div>" +
    "</div>" +
    "<div class='foot'><span><strong>Muhammad Israr</strong> &bull; www.muhammadisrar.online</span><span>muhammadisrar0328@gmail.com</span></div>" +
    "</div></body></html>";

  const blob = new Blob([htmlDoc], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "result_card_" + d.roll + ".html";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function resetResultCard() {
  document.getElementById("studentName").value = "";
  document.getElementById("rollNumber").value = "";
  for (let i = 1; i <= SUBJECTS.length; i++) {
    document.getElementById("sub" + i).value = "";
  }
  setError("");
  generatedCard = null;
  document.getElementById("outName").textContent = "—";
  document.getElementById("outRoll").textContent = "—";
  document.getElementById("outRows").innerHTML =
    '<tr><td colspan="3" class="empty-row">Fill the form and click Generate Result Card</td></tr>';
  document.getElementById("outTotal").textContent = "0 / 500";
  document.getElementById("outPercent").textContent = "0.00%";
  document.getElementById("outGrade").textContent = "—";

  const badge = document.getElementById("statusBadge");
  badge.textContent = "Ready";
  badge.className = "status-pill";

  const note = document.getElementById("subjectAnalysis");
  note.className = "subject-note";
  note.textContent = "Subject status and failed paper details will appear here once generated.";

  document.getElementById("downloadHtmlBtn").disabled = true;
  document.getElementById("printPdfBtn").disabled = true;
}

document.addEventListener("DOMContentLoaded", function () {
  const generateBtn = document.getElementById("generateBtn");
  const demoBtn = document.getElementById("demoBtn");
  const resetBtn = document.getElementById("resetBtn");
  const downloadBtn = document.getElementById("downloadHtmlBtn");
  const printBtn = document.getElementById("printPdfBtn");

  if (generateBtn) generateBtn.addEventListener("click", buildAndRenderCard);
  if (demoBtn) demoBtn.addEventListener("click", fillDemoCard);
  if (resetBtn) resetBtn.addEventListener("click", resetResultCard);
  if (downloadBtn) downloadBtn.addEventListener("click", downloadResultCardHtml);
  if (printBtn) {
    printBtn.addEventListener("click", function () {
      window.print();
    });
  }
});