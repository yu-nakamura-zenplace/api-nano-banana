# api-nano-banana 🍌

Google Gemini を活用した AI 機能モジュール

## セットアップ

```bash
bun install
```

## 環境変数

```bash
export GEMINI_API_KEY="your-api-key-here"
```

または `.env` ファイルを作成:

```env
GEMINI_API_KEY=your-api-key-here
```

## 使い方

### CLI

```bash
# ヘルプを表示
bun run cli help

# 画像を生成
bun run cli generate "A cute cat illustration"

# または直接実行
bun run src/cli.ts generate "美しい夕日の風景"
```

生成された画像は `./output/` ディレクトリに保存されます。

### モジュールとして使用

```typescript
import { ImageGenerator } from "api-nano-banana";

const generator = new ImageGenerator();

const result = await generator.generate({
  prompt: "A futuristic city at night",
  outputDir: "./my-images",
  filePrefix: "city",
  imageConfig: {
    imageSize: "1K",
  },
});

if (result.success) {
  console.log("Generated files:", result.filePaths);
}
```

### サブモジュールのインポート

```typescript
// サービスのみをインポート
import { ImageGenerator } from "api-nano-banana/services";

// 型定義のみをインポート
import type { GenerateImageOptions } from "api-nano-banana/types";
```

## プロジェクト構成

```
api-nano-banana/
├── src/
│   ├── index.ts              # ライブラリエクスポート（公開API）
│   ├── cli.ts                # CLIエントリーポイント
│   ├── config/
│   │   └── index.ts          # アプリケーション設定
│   ├── services/
│   │   ├── index.ts          # サービス集約
│   │   └── image-generator.ts
│   ├── utils/
│   │   ├── index.ts          # ユーティリティ集約
│   │   └── file.ts
│   └── types/
│       └── index.ts          # TypeScript 型定義
├── output/                   # 生成ファイル（.gitignore）
├── package.json
├── tsconfig.json
└── README.md
```

### ファイルの役割

| ファイル | 役割 |
|---------|------|
| `src/index.ts` | ライブラリの公開 API。外部からインポートする際のエントリーポイント |
| `src/cli.ts` | CLI エントリーポイント。コマンドライン実行専用 |
| `src/services/` | ビジネスロジック。各機能のサービスクラスを配置 |
| `src/config/` | 設定管理。環境変数やデフォルト値 |
| `src/utils/` | 共通ユーティリティ関数 |
| `src/types/` | TypeScript 型定義 |

## 機能拡張

新しい機能を追加する場合:

1. `src/services/` に新しいサービスファイルを作成
2. `src/services/index.ts` でエクスポート
3. `src/types/index.ts` に型定義を追加
4. `src/cli.ts` に新しいコマンドを追加

```typescript
// 例: src/services/text-generator.ts
export class TextGenerator {
  async generate(prompt: string): Promise<string> {
    // 実装
  }
}
```

## 使用モデル

本モジュールは **Gemini 3 Pro Image**（`gemini-3-pro-image-preview`）を使用しています。

### Gemini 3 Pro Image とは

Google が開発した最新の画像生成 AI モデルのプレビュー版です。

| 特徴 | 説明 |
|------|------|
| **高解像度出力** | 最大 4K の高品質画像を生成可能 |
| **多様なスタイル** | リアルな写真、イラスト、アニメ風など多彩なスタイルに対応 |
| **高度な推論能力** | 複雑な指示や多段階の画像生成・編集に対応 |
| **マルチモーダル** | テキスト、画像など複数の入力形式をサポート |

### モデルの進化

```
Imagen 3（標準モデル）
    ↓
Gemini 2.5 Flash Image
    ↓
Gemini 3 Pro Image ← 現在使用中
```

> ⚠️ **注意**: 現在プレビュー版のため、動作が不安定になる可能性があります。安定版リリース後は移行が推奨されています。

## 料金

本モジュールは Google Gemini API を使用しており、画像生成には API 利用料金が発生します。

### 画像生成の料金（2024年時点）

| モデル | 料金（1枚あたり） | 備考 |
|--------|-----------------|------|
| Imagen 3 | $0.03（約4.5円） | 標準モデル |
| Imagen 4 Preview | $0.04（約6円） | 標準画質 |
| Imagen 4 Ultra | $0.06（約9円） | 高画質 |

> ⚠️ **注意**: 料金は変更される可能性があります。最新の料金は [Google AI 公式料金ページ](https://ai.google.dev/pricing) をご確認ください。

### 無料枠

Google AI Studio では、一定の無料枠が提供されています。詳細は公式ドキュメントをご確認ください。

### コスト試算例

| 生成枚数 | 概算費用（Imagen 3） |
|---------|---------------------|
| 10枚 | $0.30（約45円） |
| 100枚 | $3.00（約450円） |
| 1,000枚 | $30.00（約4,500円） |

## API リファレンス

### `ImageGenerator`

画像生成サービス。

#### `generate(options: GenerateImageOptions): Promise<GenerateImageResult>`

| オプション | 型 | デフォルト | 説明 |
|-----------|------|---------|------|
| `prompt` | `string` | - | 生成する画像の説明（必須） |
| `outputDir` | `string` | `"./output"` | 出力ディレクトリ |
| `filePrefix` | `string` | `"generated_image"` | ファイル名のプレフィックス |
| `imageConfig.imageSize` | `"1K" \| "2K"` | `"1K"` | 画像サイズ |

### 型定義

```typescript
interface GenerateImageResult {
  success: boolean;
  filePaths: string[];
  textResponse?: string;
  error?: string;
}
```

## ライセンス

MIT
