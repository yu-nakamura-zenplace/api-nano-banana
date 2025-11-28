/**
 * 画像生成の設定
 */
export interface ImageGenerationConfig {
  /** 画像サイズ */
  imageSize: "1K" | "2K";
}

/**
 * 画像生成リクエストのオプション
 */
export interface GenerateImageOptions {
  /** 生成する画像の説明（プロンプト） */
  prompt: string;
  /** 出力ディレクトリ（デフォルト: カレントディレクトリ） */
  outputDir?: string;
  /** 出力ファイル名のプレフィックス */
  filePrefix?: string;
  /** 画像設定 */
  imageConfig?: ImageGenerationConfig;
}

/**
 * 画像生成の結果
 */
export interface GenerateImageResult {
  /** 生成に成功したか */
  success: boolean;
  /** 生成されたファイルパス（成功時） */
  filePaths: string[];
  /** テキストレスポンス（あれば） */
  textResponse?: string;
  /** エラーメッセージ（失敗時） */
  error?: string;
}

