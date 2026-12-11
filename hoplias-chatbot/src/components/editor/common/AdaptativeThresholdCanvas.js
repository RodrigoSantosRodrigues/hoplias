import React, { useRef, useEffect } from "react";

const AdaptiveThresholdCanvas = ({ imageBase64, blockSize, constantC }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (imageBase64) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      const img = new Image();

      img.src = imageBase64;
      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
        applyAdaptiveThreshold(blockSize, constantC);
      };
    }
  }, [imageBase64, blockSize, constantC]);

  const applyAdaptiveThreshold = (blockSize, constantC) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    const grayscale = [];

    // Converter para escala de cinza
    for (let i = 0; i < data.length; i += 4) {
      const gray = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
      grayscale.push(gray);
    }

    // Criar uma cópia da escala de cinza
    const binary = new Uint8ClampedArray(grayscale);

    const cols = canvas.width;
    const rows = canvas.height;

    for (let y = 0; y < rows; y += blockSize) {
      for (let x = 0; x < cols; x += blockSize) {
        let sum = 0,
          count = 0;

        // Calcular média do bloco
        for (let by = 0; by < blockSize; by++) {
          for (let bx = 0; bx < blockSize; bx++) {
            const px = x + bx;
            const py = y + by;
            if (px < cols && py < rows) {
              sum += grayscale[py * cols + px];
              count++;
            }
          }
        }

        const mean = sum / count;

        // Aplicar threshold no bloco
        for (let by = 0; by < blockSize; by++) {
          for (let bx = 0; bx < blockSize; bx++) {
            const px = x + bx;
            const py = y + by;
            if (px < cols && py < rows) {
              const index = py * cols + px;
              binary[index] = grayscale[index] > mean - constantC ? 255 : 0;
            }
          }
        }
      }
    }

    // Atualizar imagem no canvas
    for (let i = 0; i < binary.length; i++) {
      const value = binary[i];
      data[i * 4] = value; // R
      data[i * 4 + 1] = value; // G
      data[i * 4 + 2] = value; // B
    }

    ctx.putImageData(imageData, 0, 0);
  };

  return <canvas ref={canvasRef} style={{ display: "block", maxWidth: "100%" }} />;
};

export default AdaptiveThresholdCanvas;
