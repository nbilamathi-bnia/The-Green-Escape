"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { loadEnvFile } = require("node:process");

// =====================================
// DIRECTORY CONFIGURATION
// =====================================

const frontendDir = __dirname;
const distDir = path.join(frontendDir, "dist");
const envFile = path.join(frontendDir, ".env");

// =====================================
// LOAD LOCAL ENVIRONMENT VARIABLES
// =====================================

if (fs.existsSync(envFile)) {
    loadEnvFile(envFile);
    console.log("[BUILD] Local environment loaded.");
} else {
    console.log("[BUILD] Using system environment variables.");
}

const supabaseUrl = process.env.SUPABASE_URL?.trim();
const supabaseKey = process.env.SUPABASE_PUBLISHABLE_KEY?.trim();

// =====================================
// VALIDATE ENVIRONMENT VARIABLES
// =====================================

if (!supabaseUrl || !supabaseKey) {
    console.error("[ERROR] Missing Supabase configuration.");
    process.exit(1);
}

try {
    const parsedUrl = new URL(supabaseUrl);

    if (parsedUrl.protocol !== "https:") {
        throw new Error("HTTPS is required.");
    }
} catch {
    console.error("[ERROR] Invalid Supabase URL.");
    process.exit(1);
}

if (!supabaseKey.startsWith("sb_publishable_")) {
    console.error("[ERROR] A Supabase publishable key is required.");
    process.exit(1);
}

console.log("[BUILD] Supabase configuration validated.");

// =====================================
// VERIFY SOURCE DIRECTORIES
// =====================================

const sourceFolders = [
    "html",
    "css",
    "javascript",
    "images"
];

for (const folder of sourceFolders) {
    const sourcePath = path.join(frontendDir, folder);

    if (!fs.existsSync(sourcePath)) {
        console.error(`[ERROR] Missing source folder: ${folder}`);
        process.exit(1);
    }
}

// =====================================
// CLEAN PREVIOUS BUILD
// =====================================

fs.rmSync(distDir, {
    recursive: true,
    force: true
});

fs.mkdirSync(distDir, {
    recursive: true
});

console.log("[BUILD] Production directory prepared.");

// =====================================
// COPY FRONTEND FILES
// =====================================

for (const folder of sourceFolders) {
    fs.cpSync(
        path.join(frontendDir, folder),
        path.join(distDir, folder),
        { recursive: true }
    );

    console.log(`[BUILD] Copied ${folder}/`);
}

// =====================================
// GENERATE SUPABASE CLIENT
// =====================================

const clientCode = `
"use strict";

const SUPABASE_URL = ${JSON.stringify(supabaseUrl)};
const SUPABASE_PUBLISHABLE_KEY = ${JSON.stringify(supabaseKey)};

window.supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

console.log("Supabase client initialized");
`;

fs.writeFileSync(
    path.join(distDir, "javascript", "supabase-client.js"),
    clientCode,
    "utf8"
);

console.log("[BUILD] Supabase client generated.");

// =====================================
// BUILD COMPLETED
// =====================================

console.log("");
console.log("[SUCCESS] The Green Escape build completed.");
console.log(`[OUTPUT] ${distDir}`);
