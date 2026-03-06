// Scripts for INSELN //

document.addEventListener("DOMContentLoaded", () => {
  renderFullPDF("/path/to/your/document.pdf");
}

// 1. Point to your local worker file
pdfjsLib.GlobalWorkerOptions.workerSrc = "public/lib/pdfjs/build/pdf.worker.mjs";

url = "/mtrls/INSELN/INSELN.pdf"; // Example PDF URL

async function renderFullPDF(url) {
  const container = document.getElementById("pdf-viewer-container");

  try {
    // 2. Load the document
    const loadingTask = pdfjsLib.getDocument(url);
    const pdf = await loadingTask.promise;
    console.log(`PDF loaded: ${pdf.numPages} pages`);

    // 3. Loop through every page
    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      await renderPage(pdf, pageNum, container);
    }
  } catch (error) {
    console.error("Error rendering PDF:", error);
  }
}

async function renderPage(pdf, pageNum, container) {
  // Fetch the page
  const page = await pdf.getPage(pageNum);
  const viewport = page.getViewport({ scale: 1.5 }); // Adjust scale for zoom/quality

  // Create a canvas for this specific page
  const canvas = document.createElement("canvas");
  canvas.style.display = "block";
  canvas.style.marginBottom = "20px"; // Space between pages
  const context = canvas.getContext("2d");

  canvas.height = viewport.height;
  canvas.width = viewport.width;

  container = document.getElementById("body-el");
  container.appendChild(canvas);

  // Render the page into the canvas context
  const renderContext = {
    canvasContext: context,
    viewport: viewport,
  };

  await page.render(renderContext).promise;
  console.log(`Page ${pageNum} rendered`);
}

// Initialize

