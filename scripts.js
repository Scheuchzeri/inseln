// 1. Set the worker source immediately
// Use the CDN version if your local path keeps failing to rule out pathing issues

pdfjsLib.GlobalWorkerOptions.workerSrc = "public/lib/build/pdf.worker.mjs";

document.addEventListener("DOMContentLoaded", () => {
  // Call the function with your actual file path
  renderFullPDF("mtrls/inseln-src.pdf");
});

async function renderFullPDF(pdfPath) {
  // Target the element where PDFs should appear
  const container = document.getElementById("body-el");

  try {
    const loadingTask = pdfjsLib.getDocument(pdfPath);
    const pdf = await loadingTask.promise;

    // Clear container in case of re-renders

    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      await renderPage(pdf, pageNum, container);
    }
  } catch (error) {
    console.error("Error rendering PDF:", error);
  }
}

async function renderPage(pdf, pageNum, container) {
  const page = await pdf.getPage(pageNum);
  const viewport = page.getViewport({ scale: 1.5 });

  const canvas = document.createElement("canvas");
  canvas.style.display = "block";
  canvas.style.margin = "20px auto"; // Centered with spacing

  const context = canvas.getContext("2d");
  canvas.height = viewport.height;
  canvas.width = viewport.width;

  container.appendChild(canvas);

  const renderContext = {
    canvasContext: context,
    viewport: viewport,
  };

  await page.render(renderContext).promise;
}
