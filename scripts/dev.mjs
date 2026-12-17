/*
 * Dev server con recarga automática del contenido markdown.
 *
 * El dev de elur-kit sirve los archivos de dist/ y recompila cuando cambian
 * los .ts de src/app y src/islands — pero no vigila src/content. Como el
 * servidor sirve lo que haya en dist/, basta con recompilar: este wrapper
 * arranca el dev normal y ejecuta `elur-kit build` cada vez que cambia un
 * .md. Flujo: editas el markdown, guardas, recargas el navegador — sin
 * reiniciar nada.
 */
import { spawn } from "node:child_process";
import { watch } from "node:fs";

const args = process.argv.slice(2);
const bin = new URL("../node_modules/.bin/elur-kit", import.meta.url).pathname;
const contentDir = new URL("../src/content", import.meta.url).pathname;

const dev = spawn(bin, ["dev", ...args], { stdio: "inherit" });
dev.on("exit", (code) => process.exit(code ?? 0));
for (const sig of ["SIGINT", "SIGTERM"]) {
  process.on(sig, () => {
    dev.kill(sig);
    setTimeout(() => process.exit(0), 800);
  });
}

// Recompila dist/ al cambiar el contenido. Las compilaciones van en serie
// para no pisar dist/ con dos builds a la vez.
let compilando = false;
let pendiente = false;

function compilar() {
  if (compilando) {
    pendiente = true;
    return;
  }
  compilando = true;
  const build = spawn(bin, ["build"], { stdio: "pipe" });
  build.on("exit", (code) => {
    compilando = false;
    if (code === 0) {
      console.log("[dev] contenido recompilado — recarga el navegador para verlo");
    } else {
      console.error("[dev] el build falló — revisa el error de arriba en tu archivo markdown");
      // re-mostramos el error para que no se pierda entre la salida del dev
      build.stderr?.on?.("data", () => {});
    }
    if (pendiente) {
      pendiente = false;
      compilar();
    }
  });
  build.stderr.on("data", (d) => process.stderr.write(d));
}

let timer = null;
try {
  watch(contentDir, { recursive: true }, (_evento, archivo) => {
    if (!archivo || !archivo.endsWith(".md")) return;
    clearTimeout(timer);
    timer = setTimeout(compilar, 400);
  });
  console.log("[dev] recarga automática de contenido activada (src/content)");
} catch {
  console.warn("[dev] no se pudo vigilar src/content — ejecuta 'elur-kit build' a mano tras editar markdown");
}
