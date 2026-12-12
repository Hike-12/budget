function csvDate(value) {
  const date = new Date(value ?? NaN);
  if (!Number.isFinite(date.getTime())) return "";

  const year = String(date.getFullYear()).padStart(4, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function csvText(value) {
  const text = String(value ?? "");
  // Quoting alone does not stop spreadsheets from evaluating a formula.
  const safeText = /^[\t\r\n]|^\s*[=+\-@＝＋－＠]/u.test(text)
    ? `'${text}`
    : text;
  return `"${safeText.replaceAll('"', '""')}"`;
}

export function transactionsToCsv(transactions) {
  const rows = ["Date,Title,Type,Category,Amount (INR),Note"];

  for (const transaction of transactions) {
    const amount = Number(transaction.amount ?? NaN);
    rows.push(
      [
        csvDate(transaction.createdAt),
        csvText(transaction.title),
        csvText(transaction.type),
        csvText(transaction.category),
        Number.isFinite(amount) ? amount : "",
        csvText(transaction.note),
      ].join(","),
    );
  }

  return `${rows.join("\r\n")}\r\n`;
}
