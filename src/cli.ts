#!/usr/bin/env bun
/**
 * api-nano-banana CLI
 *
 * コマンドラインから各機能を実行するためのエントリーポイント
 */

import { getImageGenerator } from "./services/index.ts";

const COMMANDS = {
  generate: "generate",
  help: "help",
} as const;

type Command = (typeof COMMANDS)[keyof typeof COMMANDS];

function showHelp(): void {
  console.log(`
🍌 api-nano-banana CLI

Usage:
  bun run src/cli.ts <command> [options]

Commands:
  generate <prompt>   Generate an image from a text prompt
  help                Show this help message

Examples:
  bun run src/cli.ts generate "A cute cat illustration"
  bun run src/cli.ts generate "美しい夕日の風景"

Environment:
  GEMINI_API_KEY      Required. Your Google Gemini API key.
`);
}

async function handleGenerate(prompt: string): Promise<void> {
  if (!prompt) {
    console.error("❌ Error: Please provide a prompt for image generation.");
    console.log('\nUsage: bun run src/cli.ts generate "<prompt>"');
    process.exit(1);
  }

  console.log(`\n🎨 Generating image for: "${prompt}"\n`);

  const generator = getImageGenerator();
  const result = await generator.generate({
    prompt,
    outputDir: "./output",
  });

  if (result.success) {
    console.log(`\n✨ Generation complete!`);
    console.log(`   Files: ${result.filePaths.join(", ")}`);
    if (result.textResponse) {
      console.log(`   Response: ${result.textResponse}`);
    }
  } else {
    console.error(`\n💥 Generation failed: ${result.error}`);
    process.exit(1);
  }
}

async function main(): Promise<void> {
  const [command, ...args] = process.argv.slice(2);

  if (!command || command === COMMANDS.help) {
    showHelp();
    process.exit(0);
  }

  switch (command as Command) {
    case COMMANDS.generate:
      await handleGenerate(args.join(" "));
      break;

    default:
      console.error(`❌ Unknown command: ${command}`);
      showHelp();
      process.exit(1);
  }
}

main().catch((error: Error) => {
  console.error(`\n💥 Fatal error: ${error.message}`);
  process.exit(1);
});

