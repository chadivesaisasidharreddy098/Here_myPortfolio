import {
  credentialsList,
  identity,
  projectsLab,
  techCategories,
  techTools,
} from '../data/universe';

/**
 * Generates and downloads a clean, modern vector PDF Resume
 * synced directly with verified resume details + CTIaaS.
 */
export async function downloadResumePdf(): Promise<void> {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const mx = 46;
  const cw = pageWidth - mx * 2;
  let y = 48;

  const ensureSpace = (needed = 22) => {
    if (y + needed > pageHeight - 40) {
      doc.addPage();
      y = 46;
    }
  };

  const section = (title: string) => {
    ensureSpace(32);
    y += 9;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(194, 65, 45);
    doc.text(title.toUpperCase(), mx, y);
    y += 4;
    doc.setDrawColor(215, 211, 202);
    doc.setLineWidth(0.75);
    doc.line(mx, y, pageWidth - mx, y);
    y += 12;
  };

  const text = (
    content: string,
    opts?: { size?: number; style?: 'normal' | 'bold' | 'italic'; color?: [number, number, number]; indent?: number; gap?: number }
  ) => {
    const size = opts?.size ?? 8.7;
    const indent = opts?.indent ?? 0;
    doc.setFont('helvetica', opts?.style ?? 'normal');
    doc.setFontSize(size);
    const c = opts?.color ?? [35, 35, 38];
    doc.setTextColor(c[0], c[1], c[2]);
    const lines = doc.splitTextToSize(content, cw - indent);
    const lh = size * 1.38;
    for (const line of lines) {
      ensureSpace(lh);
      doc.text(line, mx + indent, y);
      y += lh;
    }
    if (opts?.gap) y += opts.gap;
  };

  // Masthead
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(19);
  doc.setTextColor(11, 11, 12);
  doc.text(identity.fullName, mx, y);
  y += 15;

  text(`${identity.subtitle}  |  ${identity.university}`, { size: 9.2, color: [60, 58, 54] });
  text(
    `${identity.phone}  |  ${identity.email}  |  ${identity.profiles.linkedin.handle}  |  ${identity.profiles.github.handle}`,
    { size: 7.9, color: [95, 92, 86], gap: 4 }
  );

  doc.setDrawColor(11, 11, 12);
  doc.setLineWidth(1.1);
  doc.line(mx, y, pageWidth - mx, y);
  y += 5;

  // Summary
  section('Summary');
  text(identity.summary, { size: 8.5, gap: 2 });

  // Technical Skills
  section('Technical Skills');
  techCategories.forEach((cat) => {
    const items = techTools.filter((t) => t.category === cat.id).map((t) => t.name);
    if (items.length > 0) {
      text(`${cat.label}: ${items.join(', ')}`, { size: 8.2, gap: 1.4 });
    }
  });

  // Projects
  section('Projects');
  projectsLab.forEach((p) => {
    ensureSpace(34);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.1);
    doc.setTextColor(15, 15, 16);
    doc.text(`${p.title} [${p.status}]`, mx, y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(110, 106, 98);
    doc.text(p.year, pageWidth - mx, y, { align: 'right' });
    y += 10.5;
    text(p.tagline, { size: 8.3, color: [55, 53, 49] });
    text(`Tech: ${p.stack.join(', ')}`, { size: 7.9, style: 'italic', color: [100, 96, 89], gap: 4 });
  });

  // Internship Experience
  section('Internship Experience');
  identity.experience.forEach((exp) => {
    ensureSpace(44);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(15, 15, 16);
    doc.text(exp.role, mx, y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(110, 106, 98);
    doc.text(exp.duration, pageWidth - mx, y, { align: 'right' });
    y += 11;
    text(exp.organization, { size: 8.3, style: 'italic', color: [75, 72, 66] });
    exp.highlights.forEach((h) => {
      text(`• ${h}`, { size: 8.2, color: [50, 48, 44], indent: 8 });
    });
    y += 2;
  });

  // Education
  section('Education');
  identity.education.forEach((edu) => {
    ensureSpace(32);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(15, 15, 16);
    doc.text(edu.degree, mx, y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(110, 106, 98);
    doc.text(edu.period, pageWidth - mx, y, { align: 'right' });
    y += 11;
    text(`${edu.specialization}  |  ${edu.institution}  |  ${edu.grade}`, { size: 8.3, style: 'italic', color: [70, 68, 62], gap: 3 });
  });

  // Certifications & Workshops
  section('Certifications, Workshops & Seminars');
  credentialsList.forEach((c) => {
    text(`• [${c.type}] ${c.title} — ${c.issuer}`, { size: 8.2, gap: 1.2 });
  });

  doc.save('Sai_Sasidhar_Reddy_Chadive_Resume.pdf');
}
