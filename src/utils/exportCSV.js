export function exportToCSV(dataList) {
  if (!dataList || dataList.length === 0) return;

  const headers = [
    "ID",
    "Title",
    "Amount",
    "Type",
    "Category",
    "Date",
  ];
  const rows = dataList.map((item) => [
    item.id,
    `"${item.title.replace(/"/g, '""')}"`, 
    item.amount,
    item.type,
    item.category,
    item.date,
    `"${(item.description || "").replace(/"/g, '""')}"`,
  ]);

  const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join(
    "\n",
  );
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute(
    "download",
    `financial_report_${new Date().toISOString().split("T")[0]}.csv`,
  );
  link.style.visibility = "hidden";

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
