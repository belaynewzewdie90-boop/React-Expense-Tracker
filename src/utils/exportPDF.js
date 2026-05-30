import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable"; // Import directly as a function module

export function exportToPDF(dataList) {
  // Guard clause: stop if data is empty or missing
  if (!dataList || dataList.length === 0) {
    console.warn("No data available to export to PDF.");
    return;
  }

  try {
    const doc = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    // 1. Title Header Configuration
    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.setTextColor(30, 41, 59); // Sleek slate-900 color
    doc.text("Financial Statement Report", 14, 20);

    // 2. Metadata / Timestamp Configuration
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139); // Slate-500 color
    const dateString = new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    doc.text(`Generated on: ${dateString}`, 14, 28);

    // Simple decorative line divider
    doc.setDrawColor(226, 232, 240);
    doc.line(14, 32, 196, 32);

    // 3. Document Headers Mapping
    const tableHeaders = [["Title", "Amount", "Type", "Category", "Date"]];

    // 4. Transform Transaction Objects Safely into Array Rows
    const tableRows = dataList.map((item) => {
      const amt =
        typeof item.amount === "number"
          ? item.amount
          : parseFloat(item.amount || 0);
      const displayAmount =
        item.type === "income" ? `+$${amt.toFixed(2)}` : `-$${amt.toFixed(2)}`;

      return [
        item.title || "Untitled Transaction",
        displayAmount,
        (item.type || "expense").toUpperCase(),
        item.category || "General",
        item.date || new Date().toISOString().split("T")[0],
      ];
    });

    // 5. Execute AutoTable Generation Call
    autoTable(doc, {
      startY: 38,
      head: tableHeaders,
      body: tableRows,
      theme: "striped",
      headStyles: {
        fillColor: [79, 70, 229], //  Tailwind design
        fontSize: 11,
        fontStyle: "bold",
      },
      styles: {
        font: "helvetica",
        fontSize: 10,
        cellPadding: 4,
      },
      alternatingRowStyles: {
        fillColor: [248, 250, 252], 
      },
    });

    // 6. Trigger Browser Direct Save File Prompt
    const fileTimestamp = new Date().toISOString().split("T")[0];
    doc.save(`financial_report_${fileTimestamp}.pdf`);
  } catch (error) {
    console.error(
      "Critical error during PDF generation execution pipeline:",
      error,
    );
  }
}
