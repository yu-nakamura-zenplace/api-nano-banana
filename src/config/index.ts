/**
 * アプリケーション設定
 */
export const config = {
  /** Gemini API キー */
  geminiApiKey: process.env.GEMINI_API_KEY || "",

  /** 使用するモデル */
  model: "gemini-3-pro-image-preview",

  /** デフォルトの画像設定 */
  defaultImageConfig: {
    imageSize: "1K" as const,
  },

  /** デフォルトの出力ディレクトリ */
  defaultOutputDir: "./output",

  /** デフォルトのファイルプレフィックス */
  defaultFilePrefix: "generated_image",
} as const;

/**
 * 設定のバリデーション
 */
export function validateConfig(): void {
  if (!config.geminiApiKey) {
    throw new Error(
      "GEMINI_API_KEY is not set. Please set the environment variable."
    );
  }
}

