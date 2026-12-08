export function createTwoPagePdf(): Buffer {
  const drawing = '0 0 1 rg\n50 50 100 50 re f\n';
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Count 2 /Kids [3 0 R 4 0 R] >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 300 200] /Resources <<>> /Contents 5 0 R >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 360 220] /Resources <<>> /Contents 5 0 R >>',
    `<< /Length ${drawing.length} >>\nstream\n${drawing}endstream`
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = objects.map((contents, index) => {
    const offset = pdf.length;
    pdf += `${index + 1} 0 obj\n${contents}\nendobj\n`;
    return offset.toString().padStart(10, '0');
  });
  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  pdf += offsets.map((offset) => `${offset} 00000 n \n`).join('');
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
  return Buffer.from(pdf, 'ascii');
}
