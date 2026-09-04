export function ThemeScript() {
  const code = `try{const t=localStorage.getItem("theme");const d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d)}catch(e){}`;

  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
