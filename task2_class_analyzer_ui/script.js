const PASS_MARK = 50;
const MIN_MARK = 0;
const MAX_MARK = 100;

// Parallel lists storing student names and marks for class analysis.
const studentNames = [];
const studentMarks = [];

function formatStudentName(rawName) {
  return String(rawName || "")
    .replace(/[<>]/g, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map(function (word) {
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");
}

function showError(message) {
  const errBox = document.getElementById("errorMessage");
  if (!errBox) return;
  if (!message) {
    errBox.textContent = "";
    errBox.style.display = "none";
  } else {
    errBox.textContent = message;
    errBox.style.display = "block";
  }
}

function addStudentToClass() {
  showError("");

  const nameInput = document.getElementById("studentNameInput");
  const markInput = document.getElementById("studentMarkInput");

  const cleanName = formatStudentName(nameInput ? nameInput.value : "");
  const rawMark = markInput ? String(markInput.value || "").trim() : "";

  if (!cleanName) {
    showError("Please enter a valid student name.");
    if (nameInput) nameInput.focus();
    return;
  }

  if (rawMark === "" || !/^\d+(\.\d{1,2})?$/.test(rawMark)) {
    showError("Please enter valid marks between 0 and 100.");
    if (markInput) markInput.focus();
    return;
  }

  const parsedMark = Number(rawMark);
  if (!Number.isFinite(parsedMark) || parsedMark < MIN_MARK || parsedMark > MAX_MARK) {
    showError("Marks must be between 0 and 100.");
    if (markInput) markInput.focus();
    return;
  }

  const finalMark = Number.isInteger(parsedMark)
    ? parsedMark
    : Number(parsedMark.toFixed(2));

  studentNames.push(cleanName);
  studentMarks.push(finalMark);

  nameInput.value = "";
  markInput.value = "";
  nameInput.focus();

  renderClassAnalyzer();
}

function removeStudent(index) {
  if (index < 0 || index >= studentNames.length) return;
  studentNames.splice(index, 1);
  studentMarks.splice(index, 1);
  renderClassAnalyzer();
}

function loadSampleClassData() {
  showError("");
  studentNames.length = 0;
  studentMarks.length = 0;

  const sampleStudents = [
    ["Amina Tariq", 94],
    ["Usman Farooq", 88],
    ["Bilal Ahmed", 82],
    ["Hina Mahmood", 44],
    ["Zainab Raza", 76],
    ["Hamza Saleem", 35]
  ];

  sampleStudents.forEach(function (item) {
    studentNames.push(item[0]);
    studentMarks.push(item[1]);
  });

  renderClassAnalyzer();
}

function clearClassData() {
  showError("");
  studentNames.length = 0;
  studentMarks.length = 0;

  const nameInput = document.getElementById("studentNameInput");
  const markInput = document.getElementById("studentMarkInput");
  if (nameInput) nameInput.value = "";
  if (markInput) markInput.value = "";

  renderClassAnalyzer();
}

function renderRosterList() {
  const rosterContainer = document.getElementById("rosterContainer");
  const rosterCount = document.getElementById("rosterCount");
  if (rosterCount) {
    rosterCount.textContent = String(studentNames.length);
  }
  if (!rosterContainer) return;

  rosterContainer.innerHTML = "";
  if (studentNames.length === 0) {
    const emptyDiv = document.createElement("div");
    emptyDiv.className = "empty-msg";
    emptyDiv.style.padding = "10px";
    emptyDiv.textContent = "No students added yet.";
    rosterContainer.appendChild(emptyDiv);
    return;
  }

  studentNames.forEach(function (name, idx) {
    const item = document.createElement("div");
    item.className = "roster-item";

    const label = document.createElement("span");
    label.textContent = (idx + 1) + ". " + name + " — " + studentMarks[idx] + " / 100";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "remove-btn";
    btn.textContent = "Remove";
    btn.addEventListener("click", function () {
      removeStudent(idx);
    });

    item.appendChild(label);
    item.appendChild(btn);
    rosterContainer.appendChild(item);
  });
}

function renderTopThree(rankedStudents, topThreeBox) {
  if (!topThreeBox) return;
  topThreeBox.innerHTML = "";

  if (rankedStudents.length === 0) {
    const placeholder = document.createElement("span");
    placeholder.style.color = "#64748b";
    placeholder.textContent = "No students added yet.";
    topThreeBox.appendChild(placeholder);
    return;
  }

  const medals = ["1st", "2nd", "3rd"];
  const limit = Math.min(3, rankedStudents.length);

  for (let i = 0; i < limit; i++) {
    const student = rankedStudents[i];
    const chip = document.createElement("span");
    chip.className = "score-chip";
    chip.textContent = medals[i] + ": " + student.name + " (" + student.marks + ")";
    topThreeBox.appendChild(chip);
  }
}

function renderSummaryAndTable() {
  const total = studentMarks.length;
  const printBtn = document.getElementById("printReportBtn");
  const avgValue = document.getElementById("avgValue");
  const totalStudentsLabel = document.getElementById("totalStudentsLabel");
  const highValue = document.getElementById("highValue");
  const highScorersLabel = document.getElementById("highScorersLabel");
  const lowValue = document.getElementById("lowValue");
  const lowScorersLabel = document.getElementById("lowScorersLabel");
  const passFailValue = document.getElementById("passFailValue");
  const topThreeBox = document.getElementById("topThreeList");
  const aboveAvgBox = document.getElementById("aboveAvgList");
  const sortedMarksBox = document.getElementById("sortedMarksList");
  const tbody = document.getElementById("rankingTableBody");

  if (total === 0) {
    if (avgValue) avgValue.textContent = "0.00";
    if (totalStudentsLabel) totalStudentsLabel.textContent = "0 Students";
    if (highValue) highValue.textContent = "—";
    if (highScorersLabel) highScorersLabel.textContent = "By: —";
    if (lowValue) lowValue.textContent = "—";
    if (lowScorersLabel) lowScorersLabel.textContent = "By: —";
    if (passFailValue) passFailValue.textContent = "0 / 0";
    renderTopThree([], topThreeBox);

    if (aboveAvgBox) {
      aboveAvgBox.innerHTML = '<span style="color:#64748b;">No data available yet.</span>';
    }
    if (sortedMarksBox) {
      sortedMarksBox.innerHTML = '<span style="color:#64748b;">No data available yet.</span>';
    }
    if (tbody) {
      tbody.innerHTML =
        '<tr><td colspan="4" class="empty-msg">Add students or click Load Sample Class to analyze marks.</td></tr>';
    }
    if (printBtn) printBtn.disabled = true;
    return;
  }

  const totalSum = studentMarks.reduce(function (acc, val) {
    return acc + val;
  }, 0);
  const average = totalSum / total;
  const highest = Math.max.apply(null, studentMarks);
  const lowest = Math.min.apply(null, studentMarks);

  const highScorers = [];
  const lowScorers = [];
  const aboveAverageStudents = [];
  let passedCount = 0;
  let failedCount = 0;

  for (let i = 0; i < total; i++) {
    const score = studentMarks[i];
    const name = studentNames[i];

    if (score === highest) highScorers.push(name);
    if (score === lowest) lowScorers.push(name);
    if (score >= PASS_MARK) {
      passedCount++;
    } else {
      failedCount++;
    }
    if (score > average) {
      aboveAverageStudents.push(name + " (" + score + ")");
    }
  }

  if (avgValue) avgValue.textContent = average.toFixed(2);
  if (totalStudentsLabel) {
    totalStudentsLabel.textContent = total + (total === 1 ? " Student" : " Students");
  }
  if (highValue) highValue.textContent = String(highest);
  if (highScorersLabel) highScorersLabel.textContent = "By: " + highScorers.join(", ");
  if (lowValue) lowValue.textContent = String(lowest);
  if (lowScorersLabel) lowScorersLabel.textContent = "By: " + lowScorers.join(", ");
  if (passFailValue) passFailValue.textContent = passedCount + " / " + failedCount;

  const ranked = studentNames
    .map(function (name, idx) {
      return { name: name, marks: studentMarks[idx] };
    })
    .sort(function (a, b) {
      if (b.marks !== a.marks) return b.marks - a.marks;
      return a.name.localeCompare(b.name);
    });

  renderTopThree(ranked, topThreeBox);

  if (aboveAvgBox) {
    aboveAvgBox.innerHTML = "";
    if (aboveAverageStudents.length === 0) {
      const span = document.createElement("span");
      span.style.color = "#64748b";
      span.textContent = "No student scored above the class average.";
      aboveAvgBox.appendChild(span);
    } else {
      aboveAverageStudents.forEach(function (entry) {
        const chip = document.createElement("span");
        chip.className = "score-chip";
        chip.textContent = entry;
        aboveAvgBox.appendChild(chip);
      });
    }
  }

  if (sortedMarksBox) {
    sortedMarksBox.innerHTML = "";
    const sortedDesc = studentMarks.slice().sort(function (a, b) {
      return b - a;
    });
    sortedDesc.forEach(function (mark) {
      const chip = document.createElement("span");
      chip.className = "score-chip";
      chip.textContent = String(mark);
      sortedMarksBox.appendChild(chip);
    });
  }

  if (tbody) {
    tbody.innerHTML = "";
    ranked.forEach(function (student, idx) {
      const tr = document.createElement("tr");

      const tdRank = document.createElement("td");
      tdRank.textContent = idx < 3 ? "#" + (idx + 1) + " (Top)" : String(idx + 1);

      const tdName = document.createElement("td");
      tdName.style.fontWeight = "600";
      tdName.textContent = student.name;

      const tdMarks = document.createElement("td");
      tdMarks.style.textAlign = "right";
      tdMarks.style.fontWeight = "600";
      tdMarks.textContent = student.marks + " / 100";

      const tdStatus = document.createElement("td");
      tdStatus.style.textAlign = "right";
      const isPassed = student.marks >= PASS_MARK;
      const badge = document.createElement("span");
      badge.className = "pill " + (isPassed ? "pill-pass" : "pill-fail");
      badge.textContent = isPassed ? "Pass" : "Fail";
      tdStatus.appendChild(badge);

      tr.appendChild(tdRank);
      tr.appendChild(tdName);
      tr.appendChild(tdMarks);
      tr.appendChild(tdStatus);
      tbody.appendChild(tr);
    });
  }

  if (printBtn) printBtn.disabled = false;
}

function renderClassAnalyzer() {
  renderRosterList();
  renderSummaryAndTable();
}

function initClassAnalyzer() {
  const addBtn = document.getElementById("addStudentBtn");
  const sampleBtn = document.getElementById("loadSampleBtn");
  const clearBtn = document.getElementById("clearAllBtn");
  const printBtn = document.getElementById("printReportBtn");
  const nameInput = document.getElementById("studentNameInput");
  const markInput = document.getElementById("studentMarkInput");

  if (addBtn) addBtn.addEventListener("click", addStudentToClass);
  if (sampleBtn) sampleBtn.addEventListener("click", loadSampleClassData);
  if (clearBtn) clearBtn.addEventListener("click", clearClassData);
  if (printBtn) {
    printBtn.addEventListener("click", function () {
      window.print();
    });
  }

  [nameInput, markInput].forEach(function (inputEl) {
    if (inputEl) {
      inputEl.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
          event.preventDefault();
          addStudentToClass();
        }
      });
    }
  });

  renderClassAnalyzer();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initClassAnalyzer);
} else {
  initClassAnalyzer();
}