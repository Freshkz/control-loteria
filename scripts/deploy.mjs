// Publica dist/ en la rama gh-pages (GitHub Pages). Uso: npm run deploy
// Se compila en esta PC porque @fresh/ui vive en una carpeta hermana que GitHub no tiene.
import { execSync } from "node:child_process";

const run = (cmd, cwd = ".") => execSync(cmd, { cwd, stdio: "inherit" });
const remote = execSync("git remote get-url origin").toString().trim();

run("npm run build");
run("git init -q -b gh-pages", "dist");
run("git add -A", "dist");
run(`git commit -q -m "Deploy ${new Date().toISOString()}"`, "dist");
run(`git push -f -q "${remote}" gh-pages`, "dist");
console.log("Publicado en GitHub Pages.");
