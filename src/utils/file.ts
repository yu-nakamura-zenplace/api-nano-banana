import { mkdir } from "fs/promises";
import { dirname } from "path";

/**
 * ディレクトリが存在しない場合は作成する
 */
export async function ensureDir(dirPath: string): Promise<void> {
  try {
    await mkdir(dirPath, { recursive: true });
  } catch (error) {
    // ディレクトリが既に存在する場合は無視
    if ((error as NodeJS.ErrnoException).code !== "EEXIST") {
      throw error;
    }
  }
}

/**
 * バイナリデータをファイルに保存する
 */
export async function saveBinaryFile(
  filePath: string,
  content: Buffer
): Promise<void> {
  // 出力ディレクトリを確保
  await ensureDir(dirname(filePath));

  // Bunのファイル書き込みを使用
  await Bun.write(filePath, content);
}

