const RESUME_PDF_PATH = encodeURI("/assets/Dakshraj resume.pdf");

/** Downloads the static PDF résumé from public/assets. */
export function downloadResume() {
  const link = document.createElement("a");
  link.href = RESUME_PDF_PATH;
  link.download = "Dakshraj-Resume.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
