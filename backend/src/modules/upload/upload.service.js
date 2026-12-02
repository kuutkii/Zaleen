const axios = require('axios');
const fs = require('fs');
const { PDFDocument } = require('pdf-lib');
const mammoth = require('mammoth');
const officeParser = require('officeparser');
const logger = require('../../utils/logger');

const withTimeout = (promise, ms) => {
  let timeout;
  const timeoutPromise = new Promise((_, reject) => {
    timeout = setTimeout(() => reject(new Error('Operation timed out (possible decompression bomb)')), ms);
  });
  return Promise.race([promise, timeoutPromise]).finally(() => clearTimeout(timeout));
};

const loadFileBuffer = async (fileUrl, localPath) => {
  // Prefer local disk path — /uploads is auth-gated, so axios(fileUrl) often 401s.
  if (localPath && fs.existsSync(localPath)) {
    return fs.readFileSync(localPath);
  }
  const response = await axios.get(fileUrl, { responseType: 'arraybuffer' });
  return response.data;
};

const getPageCount = async (fileUrl, mimetype, isEncrypted = false, claimedPages = 1, localPath = null) => {
  if (isEncrypted) {
    logger.info(`E2E Encrypted file detected. Bypassing server-side parse. Claimed pages: ${claimedPages}`);
    return claimedPages;
  }
  
  try {
    if (mimetype === 'application/pdf') {
      const data = await loadFileBuffer(fileUrl, localPath);
      const pdfDoc = await PDFDocument.load(data);
      return pdfDoc.getPageCount();
    } 
    else if (mimetype.includes('image/')) {
      return 1;
    }
    else if (mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
      const data = await loadFileBuffer(fileUrl, localPath);
      // P2: Protect against decompression bombs with a 5-second timeout
      const result = await withTimeout(mammoth.extractRawText({ buffer: Buffer.from(data) }), 5000);
      const text = result.value;
      const wordCount = text.split(/\s+/).filter(word => word.length > 0).length;
      const estimatedPages = Math.max(1, Math.ceil(wordCount / 400));
      logger.info(`DOCX page estimation: ${wordCount} words → ${estimatedPages} pages`);
      return estimatedPages;
    }
    else if (mimetype === 'application/vnd.openxmlformats-officedocument.presentationml.presentation') {
      const data = await loadFileBuffer(fileUrl, localPath);
      // P2: Protect against decompression bombs with a 5-second timeout
      const text = await withTimeout(officeParser.parseOfficeAsync(Buffer.from(data)), 5000);
      const slideBlocks = text.split(/\n\n+/).filter(block => block.trim().length > 0);
      const slideCount = Math.max(1, slideBlocks.length);
      logger.info(`PPTX slide estimation: ${slideCount} slides detected`);
      return slideCount;
    }
  } catch (err) {
    logger.error(`Error getting page count: ${err?.message || err}`);
    return 1; // Fallback — charge for at least 1 page
  }
  return 1;
};

module.exports = {
  getPageCount
};
