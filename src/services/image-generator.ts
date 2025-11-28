import { GoogleGenAI } from "@google/genai";
import mime from "mime";
import { join } from "path";
import { config, validateConfig } from "../config/index.ts";
import type {
  GenerateImageOptions,
  GenerateImageResult,
} from "../types/index.ts";
import { saveBinaryFile } from "../utils/file.ts";

/**
 * タイムスタンプを生成する（YYYYMMDD_HHmmss 形式）
 */
function generateTimestamp(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");
  return `${year}${month}${day}_${hours}${minutes}${seconds}`;
}

/**
 * 画像生成サービス
 */
export class ImageGenerator {
  private ai: GoogleGenAI;

  constructor() {
    validateConfig();
    this.ai = new GoogleGenAI({
      apiKey: config.geminiApiKey,
    });
  }

  /**
   * プロンプトから画像を生成する
   */
  async generate(options: GenerateImageOptions): Promise<GenerateImageResult> {
    const {
      prompt,
      outputDir = config.defaultOutputDir,
      filePrefix = config.defaultFilePrefix,
      imageConfig = config.defaultImageConfig,
    } = options;

    const generationConfig = {
      responseModalities: ["IMAGE", "TEXT"],
      imageConfig: {
        imageSize: imageConfig.imageSize,
      },
    };

    const contents = [
      {
        role: "user",
        parts: [{ text: prompt }],
      },
    ];

    try {
      const response = await this.ai.models.generateContentStream({
        model: config.model,
        config: generationConfig,
        contents,
      });

      const filePaths: string[] = [];
      let textResponse = "";
      let fileIndex = 0;
      const timestamp = generateTimestamp();

      for await (const chunk of response) {
        const parts = chunk.candidates?.[0]?.content?.parts;
        if (!parts) {
          continue;
        }

        const inlineData = parts[0]?.inlineData;
        if (inlineData) {
          const fileExtension =
            mime.getExtension(inlineData.mimeType || "") || "png";
          const fileName = `${filePrefix}_${timestamp}_${fileIndex++}.${fileExtension}`;
          const filePath = join(outputDir, fileName);

          const buffer = Buffer.from(inlineData.data || "", "base64");
          await saveBinaryFile(filePath, buffer);
          filePaths.push(filePath);

          console.log(`✅ Image saved: ${filePath}`);
        } else if (chunk.text) {
          textResponse += chunk.text;
        }
      }

      return {
        success: true,
        filePaths,
        textResponse: textResponse || undefined,
      };
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error occurred";
      console.error(`❌ Image generation failed: ${errorMessage}`);

      return {
        success: false,
        filePaths: [],
        error: errorMessage,
      };
    }
  }
}

/**
 * ImageGeneratorのシングルトンインスタンスを取得
 */
let instance: ImageGenerator | null = null;

export function getImageGenerator(): ImageGenerator {
  if (!instance) {
    instance = new ImageGenerator();
  }
  return instance;
}

