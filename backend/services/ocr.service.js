const { exec } = require("child_process");

/* Path to Tesseract executable */
const TESSERACT_PATH = `"C:\\Program Files\\Tesseract-OCR\\tesseract.exe"`;

exports.extractText = async (imagePath) => {
  return new Promise((resolve, reject) => {

    console.log("🧠 OCR IMAGE:", imagePath);

    exec(
      `${TESSERACT_PATH} "${imagePath}" stdout -l eng`,
      { maxBuffer: 1024 * 1024 * 20 },
      (error, stdout, stderr) => {

        if (error) {
          console.error("❌ OCR ERROR:", stderr || error.message);
          return reject(new Error("OCR failed"));
        }

        if (!stdout || stdout.trim().length === 0) {
          return reject(new Error("No text detected"));
        }

        resolve(stdout);
      }
    );
  });
};