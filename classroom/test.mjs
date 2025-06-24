import fs from "fs";
import { execSync } from "child_process";

let passed = 0;
let total = 3;

try {
    let found = false;

    if (fs.existsSync("package.json")) {
        const rootPkg = JSON.parse(fs.readFileSync("package.json", "utf8"));
        if (
            (rootPkg.dependencies && rootPkg.dependencies.next) ||
            (rootPkg.devDependencies && rootPkg.devDependencies.next)
        ) {
            found = true;
        }
    }

    if (!found && fs.existsSync("frontend/package.json")) {
        const frontendPkg = JSON.parse(fs.readFileSync("frontend/package.json", "utf8"));
        if (
            (frontendPkg.dependencies && frontendPkg.dependencies.next) ||
            (frontendPkg.devDependencies && frontendPkg.devDependencies.next)
        ) {
            found = true;
        }
    }

    if (found) {
        console.log("✅ Teste 2/3: Next.js está listado em package.json.");
        passed++;
    } else {
        console.log("❌ Teste 2/3: Next.js não está listado nas dependências.");
    }
} catch (e) {
    console.error("❌ Teste 2/3: Erro ao ler package.json: ", e.message);
}
