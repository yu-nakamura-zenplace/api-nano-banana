/**
 * api-nano-banana
 *
 * Google Gemini を活用した AI 機能モジュール
 *
 * @example
 * ```typescript
 * import { ImageGenerator } from "api-nano-banana";
 *
 * const generator = new ImageGenerator();
 * const result = await generator.generate({
 *   prompt: "A beautiful sunset",
 * });
 * ```
 */

// ============================================================
// Types
// ============================================================
export type {
  ImageGenerationConfig,
  GenerateImageOptions,
  GenerateImageResult,
} from "./types/index.ts";

// ============================================================
// Services
// ============================================================
export { ImageGenerator, getImageGenerator } from "./services/index.ts";

// ============================================================
// Config
// ============================================================
export { config, validateConfig } from "./config/index.ts";

// ============================================================
// Utilities
// ============================================================
export { saveBinaryFile, ensureDir } from "./utils/index.ts";
