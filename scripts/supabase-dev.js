#!/usr/bin/env node

/**
 * UCBH Career Guidance App - Supabase Development Helper
 *
 * This script provides common Supabase operations for development.
 * Usage: node scripts/supabase-dev.js [command]
 */

const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const commands = {
  start: "Start local Supabase development environment",
  stop: "Stop local Supabase",
  reset: "Reset local database with fresh migrations and seed data",
  studio: "Open Supabase Studio in browser",
  types: "Generate TypeScript types from local database",
  status: "Check Supabase services status",
  logs: "View Supabase logs",
  help: "Show this help message",
};

function runCommand(cmd, description) {
  console.log(`\n🔄 ${description}...`);
  try {
    execSync(cmd, { stdio: "inherit", cwd: process.cwd() });
    console.log(`✅ ${description} completed successfully!`);
  } catch (error) {
    console.error(`❌ Error: ${description} failed`);
    process.exit(1);
  }
}

function showHelp() {
  console.log("\n🚀 UCBH Supabase Development Helper\n");
  console.log("Available commands:\n");

  Object.entries(commands).forEach(([cmd, desc]) => {
    console.log(`  ${cmd.padEnd(10)} - ${desc}`);
  });

  console.log("\nExamples:");
  console.log("  node scripts/supabase-dev.js start");
  console.log("  node scripts/supabase-dev.js reset");
  console.log("  node scripts/supabase-dev.js types");
  console.log("");
}

function openStudio() {
  console.log("\n🎨 Opening Supabase Studio...");
  console.log("📍 Studio will open at: http://localhost:54323");

  // Try to open in default browser
  const open =
    process.platform === "darwin"
      ? "open"
      : process.platform === "win32"
      ? "start"
      : "xdg-open";

  try {
    execSync(`${open} http://localhost:54323`, { stdio: "ignore" });
  } catch (error) {
    console.log("Please manually open: http://localhost:54323");
  }
}

function generateTypes() {
  const typesPath = path.join(process.cwd(), "types", "supabase.ts");

  console.log("\n📝 Generating TypeScript types...");
  console.log(`📍 Output: ${typesPath}`);

  // Ensure types directory exists
  const typesDir = path.dirname(typesPath);
  if (!fs.existsSync(typesDir)) {
    fs.mkdirSync(typesDir, { recursive: true });
  }

  try {
    execSync(`npx supabase gen types typescript --local > "${typesPath}"`, {
      cwd: process.cwd(),
      stdio: ["ignore", "pipe", "inherit"],
    });

    console.log("✅ TypeScript types generated successfully!");
    console.log(
      '💡 Import them in your components: import { Database } from "@/types/supabase"'
    );
  } catch (error) {
    console.error(
      "❌ Failed to generate types. Make sure Supabase is running locally."
    );
    process.exit(1);
  }
}

function checkEnvFile() {
  const envPath = path.join(process.cwd(), ".env.local");
  const envExamplePath = path.join(process.cwd(), "env.example");

  if (!fs.existsSync(envPath) && fs.existsSync(envExamplePath)) {
    console.log("\n⚠️  .env.local not found!");
    console.log(
      "📋 Copy env.example to .env.local and fill in your Supabase credentials:"
    );
    console.log("   cp env.example .env.local");
    console.log("");
  }
}

// Main execution
const command = process.argv[2];

switch (command) {
  case "start":
    checkEnvFile();
    runCommand(
      "npx supabase start",
      "Starting Supabase development environment"
    );
    console.log("\n🎉 Supabase is ready!");
    console.log("📊 Studio: http://localhost:54323");
    console.log(
      "🗄️  Database: postgresql://postgres:postgres@localhost:54322/postgres"
    );
    console.log("🌐 API: http://localhost:54321");
    break;

  case "stop":
    runCommand("npx supabase stop", "Stopping Supabase");
    break;

  case "reset":
    runCommand(
      "npx supabase db reset",
      "Resetting database with migrations and seed data"
    );
    console.log(
      "\n💡 Don't forget to regenerate types if you made schema changes:"
    );
    console.log("   node scripts/supabase-dev.js types");
    break;

  case "studio":
    openStudio();
    break;

  case "types":
    generateTypes();
    break;

  case "status":
    runCommand("npx supabase status", "Checking Supabase services status");
    break;

  case "logs":
    runCommand("npx supabase logs", "Viewing Supabase logs");
    break;

  case "help":
  case undefined:
    showHelp();
    break;

  default:
    console.log(`❌ Unknown command: ${command}`);
    showHelp();
    process.exit(1);
}
