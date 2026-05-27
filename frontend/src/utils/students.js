export function getAgeBand(age) {
  if (age <= 12) return "Foundation";
  if (age <= 16) return "Middle";
  if (age <= 19) return "Senior";
  return "Alumni";
}

export function getStudentStats(students) {
  const total = students.length;
  const ages = students.map((student) => Number(student.age)).filter(Boolean);
  const averageAge = total
    ? Math.round((ages.reduce((sum, age) => sum + age, 0) / total) * 10) / 10
    : 0;

  return {
    total,
    averageAge,
    youngest: ages.length ? Math.min(...ages) : 0,
    oldest: ages.length ? Math.max(...ages) : 0,
  };
}

export function toCsv(students) {
  const rows = [
    ["ID", "Name", "Age", "Level"],
    ...students.map((student) => [
      student.id,
      student.name,
      student.age,
      getAgeBand(Number(student.age)),
    ]),
  ];

  return rows
    .map((row) =>
      row
        .map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`)
        .join(",")
    )
    .join("\n");
}

export function downloadCsv(students) {
  const blob = new Blob([toCsv(students)], {
    type: "text/csv;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "students.csv";
  link.click();
  URL.revokeObjectURL(url);
}
