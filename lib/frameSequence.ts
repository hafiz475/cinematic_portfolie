/**
 * Frame Sequence Preloader & Combined-Array Manager
 *
 * Loads three acts of image sequences and concatenates them
 * into one master timeline for scroll-driven playback.
 */

export interface FrameSequenceConfig {
  actOnePath: string;
  actOneCount: number;
  actTwoPath: string;
  actTwoCount: number;
  actThreePath: string;
  actThreeCount: number;
  filePrefix: string;
  fileExtension: string;
}

export interface FrameSequenceResult {
  frames: HTMLImageElement[];
  actTwoStart: number;
  actThreeStart: number;
  totalFrames: number;
}

/**
 * Generate zero-padded frame filename
 */
function padFrameNumber(n: number, digits: number = 3): string {
  return String(n).padStart(digits, "0");
}

/**
 * Preload all frames across three acts with a progress callback.
 * Returns a combined array of HTMLImageElement[].
 */
export function preloadFrameSequence(
  config: FrameSequenceConfig,
  onProgress?: (loaded: number, total: number) => void
): Promise<FrameSequenceResult> {
  const {
    actOnePath,
    actOneCount,
    actTwoPath,
    actTwoCount,
    actThreePath,
    actThreeCount,
    filePrefix,
    fileExtension,
  } = config;

  const totalFrames = actOneCount + actTwoCount + actThreeCount;
  const actTwoStart = actOneCount;
  const actThreeStart = actOneCount + actTwoCount;

  let loadedCount = 0;

  // Build frame path arrays
  const framePaths: string[] = [];

  for (let i = 1; i <= actOneCount; i++) {
    framePaths.push(`${actOnePath}/${filePrefix}${padFrameNumber(i)}.${fileExtension}`);
  }
  for (let i = 1; i <= actTwoCount; i++) {
    framePaths.push(`${actTwoPath}/${filePrefix}${padFrameNumber(i)}.${fileExtension}`);
  }
  for (let i = 1; i <= actThreeCount; i++) {
    framePaths.push(`${actThreePath}/${filePrefix}${padFrameNumber(i)}.${fileExtension}`);
  }

  return new Promise((resolve, reject) => {
    const frames: HTMLImageElement[] = new Array(totalFrames);
    let hasErrored = false;

    framePaths.forEach((path, index) => {
      const img = new Image();

      img.onload = () => {
        if (hasErrored) return;
        frames[index] = img;
        loadedCount++;
        onProgress?.(loadedCount, totalFrames);

        if (loadedCount === totalFrames) {
          resolve({ frames, actTwoStart, actThreeStart, totalFrames });
        }
      };

      img.onerror = () => {
        if (hasErrored) return;
        // Don't fail on individual frames — create a fallback
        loadedCount++;
        frames[index] = img; // still store the broken image ref
        onProgress?.(loadedCount, totalFrames);

        if (loadedCount === totalFrames) {
          resolve({ frames, actTwoStart, actThreeStart, totalFrames });
        }
      };

      img.src = path;
    });
  });
}

/**
 * Get the current "act" label based on frame index
 */
export function getActLabel(
  frameIndex: number,
  actTwoStart: number,
  actThreeStart: number
): { act: number; label: string } {
  if (frameIndex >= actThreeStart) {
    return { act: 3, label: "chapter three" };
  } else if (frameIndex >= actTwoStart) {
    return { act: 2, label: "chapter two" };
  }
  return { act: 1, label: "chapter one" };
}

/**
 * Draw a frame onto a canvas with object-fit: cover behavior
 * and optional zoom factor to hide letterboxing.
 */
export function drawFrameToCanvas(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  canvasWidth: number,
  canvasHeight: number,
  zoomFactor: number = 1.35
): void {
  if (!image || !image.naturalWidth) return;

  const imgW = image.naturalWidth;
  const imgH = image.naturalHeight;
  const canvasAspect = canvasWidth / canvasHeight;
  const imgAspect = imgW / imgH;

  let drawW: number, drawH: number, offsetX: number, offsetY: number;

  if (imgAspect > canvasAspect) {
    // Image is wider — fit by height
    drawH = canvasHeight * zoomFactor;
    drawW = drawH * imgAspect;
  } else {
    // Image is taller — fit by width
    drawW = canvasWidth * zoomFactor;
    drawH = drawW / imgAspect;
  }

  offsetX = (canvasWidth - drawW) / 2;
  offsetY = (canvasHeight - drawH) / 2;

  ctx.clearRect(0, 0, canvasWidth, canvasHeight);
  ctx.drawImage(image, offsetX, offsetY, drawW, drawH);
}
