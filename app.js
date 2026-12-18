const students = [
  { roll: "CS-101", name: "Aarav Sharma", attended: 34, total: 40 },
  { roll: "CS-102", name: "Priya Patel", attended: 26, total: 40 },
  { roll: "CS-103", name: "Rohan Verma", attended: 37, total: 40 },
  { roll: "CS-104", name: "Sneha Kulkarni", attended: 27, total: 40 }
];

function calculateRecovery(attended, total) {
  const pct = (attended / total) * 100;
  if (pct >= 75) return "On Track — Safe for Exams";
  const needed = Math.ceil((0.75 * total - attended) / 0.25);
  return `Attend next ${needed} consecutive classes to reach 75%`;
}

function renderTable() {
  const tbody = document.getElementById("studentTable");
  tbody.innerHTML = "";
  let totalPct = 0;
  let atRisk = 0;

  students.forEach((s) => {
    const pct = ((s.attended / s.total) * 100).toFixed(1);
    totalPct += parseFloat(pct);
    const isRisk = pct < 75;
    if (isRisk) atRisk++;

    tbody.innerHTML += `
      <tr>
        <td>${s.roll}</td>
        <td>${s.name}</td>
        <td>${s.attended} / ${s.total}</td>
        <td class="${isRisk ? "risk-text" : "safe-text"}">${pct}%</td>
        <td>${calculateRecovery(s.attended, s.total)}</td>
      </tr>
    `;
  });

  document.getElementById("campusAvg").innerText = (totalPct / students.length).toFixed(1) + "%";
  document.getElementById("riskCount").innerText = atRisk;
}

function simulateQRCheckIn() {
  students.forEach((s) => {
    s.total += 1;
    if (s.attended / s.total < 0.78) s.attended += 1;
  });
  renderTable();
}

renderTable();
