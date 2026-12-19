// A small C++ (and Makefile) highlighter that builds DOM nodes, never HTML
// strings: comments, strings, preprocessor lines, keywords and numbers.
const KEYWORDS = new Set(("alignas alignof and asm auto bool break case catch char class const const_cast continue default delete do double " +
  "dynamic_cast else enum explicit extern false float for friend goto if inline int long mutable namespace new not operator or private " +
  "protected public register reinterpret_cast return short signed sizeof static static_cast struct switch template this throw true try " +
  "typedef typeid typename union unsigned using virtual void volatile while size_t std").split(" "));

const CPP = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(^[ \t]*#[^\n]*)|\b(\d+(?:\.\d+)?f?)\b|\b([A-Za-z_]\w*)\b/gm;
const MAKE = /(#[^\n]*)|(\$\([^)]*\)|\$\{[^}]*\})|(^[\w.%/-]+(?=\s*:[^=]))/gm;

export function highlight(src: string, makefile = false): Node[] {
  const nodes: Node[] = [];
  const re = makefile ? MAKE : CPP;
  let last = 0;
  const span = (cls: string, text: string) => {
    const s = document.createElement("span");
    s.className = cls;
    s.textContent = text;
    nodes.push(s);
  };
  for (const m of src.matchAll(re)) {
    const i = m.index ?? 0;
    if (makefile) {
      const cls = m[1] ? "c" : m[2] ? "p" : "k";
      if (i > last) nodes.push(document.createTextNode(src.slice(last, i)));
      span(cls, m[0]);
      last = i + m[0].length;
      continue;
    }
    let cls = "";
    if (m[1]) cls = "c";
    else if (m[2]) cls = "s";
    else if (m[3]) cls = "p";
    else if (m[4]) cls = "n";
    else if (m[5] && KEYWORDS.has(m[5])) cls = "k";
    if (!cls) continue;
    if (i > last) nodes.push(document.createTextNode(src.slice(last, i)));
    span(cls, m[0]);
    last = i + m[0].length;
  }
  if (last < src.length) nodes.push(document.createTextNode(src.slice(last)));
  return nodes;
}
