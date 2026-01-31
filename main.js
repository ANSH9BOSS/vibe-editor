require.config({
  paths: {
    vs: "https://unpkg.com/monaco-editor@0.45.0/min/vs"
  }
});

require(["vs/editor/editor.main"], function () {
  monaco.editor.create(document.getElementById("editor"), {
    value: "// Vibe coding starts here 😎\n\nconst hello = () => {\n  console.log('Hello world')\n}",
    language: "javascript",
    theme: "vs-dark",
    fontSize: 14,
    minimap: { enabled: false }
  });
});
EOFcat <<EOF > main.js
require.config({
  paths: {
    vs: "https://unpkg.com/monaco-editor@0.45.0/min/vs"
  }
});

require(["vs/editor/editor.main"], function () {
  monaco.editor.create(document.getElementById("editor"), {
    value: "// Vibe coding starts here 😎\n\nconst hello = () => {\n  console.log('Hello world')\n}",
    language: "javascript",
    theme: "vs-dark",
    fontSize: 14,
    minimap: { enabled: false }
  });
});
