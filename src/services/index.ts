/**
 * Services
 *
 * アプリケーションの各機能を提供するサービス層
 * 新しい機能を追加する場合は、ここに新しいサービスをエクスポートする
 */

// 画像生成サービス
export { ImageGenerator, getImageGenerator } from "./image-generator.ts";

// 将来の拡張例:
// export { TextGenerator, getTextGenerator } from "./text-generator.ts";
// export { AudioGenerator, getAudioGenerator } from "./audio-generator.ts";

