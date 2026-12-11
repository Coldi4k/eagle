const VERSIONS = [
  { name: "Eaglercraft 1.8",              file: "one", parts: 1 },
  { name: "Eaglercraft 1.8 (WASM-GC)",    file: "oneWASM", parts: 1 },
  { name: "Eaglercraft 1.12.2",           file: "two", parts: 2 },
  { name: "Eaglercraft 1.12 (WASM-GC)",   file: "twoWASM", parts: 1 },
  { name: "Eaglercraft 26.2",             file: "three", parts: 4 },
];

let selected = VERSIONS[0];
const dropdown = document.getElementById("my-dropdown");

const selectedEl = document.createElement("div");
selectedEl.className = "dropdown-selected";
const listEl = document.createElement("div");
listEl.className = "dropdown-list";
dropdown.append(selectedEl, listEl);

function render() {
  selectedEl.textContent = selected.name + " \u25BE";
  listEl.innerHTML = "";
  VERSIONS.forEach((v) => {
    const opt = document.createElement("div");
    opt.className = "dropdown-option" + (v === selected ? " active" : "");
    opt.textContent = v.name;
    opt.addEventListener("click", (e) => {
      e.stopPropagation();
      selected = v;
      dropdown.classList.remove("open");
      render();
    });
    listEl.appendChild(opt);
  });
}

selectedEl.addEventListener("click", (e) => {
  e.stopPropagation();
  dropdown.classList.toggle("open");
});
document.addEventListener("click", () => dropdown.classList.remove("open"));

// The game files are split into <25 MB parts (GitHub web upload limit).
// Download the parts, glue them back together in the browser, and open the result.
let loading = false;
const playBtn = document.querySelector(".minecraft-button");

async function play() {
  if (loading) return;
  loading = true;
  const v = selected;
  try {
    const buffers = [];
    for (let i = 0; i < v.parts; i++) {
      playBtn.textContent = "Loading " + (i + 1) + "/" + v.parts + "...";
      const url = "games/" + v.file + ".html.part" + String(i).padStart(2, "0");
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to load " + url + " (" + res.status + ")");
      buffers.push(await res.arrayBuffer());
    }
    const blob = new Blob(buffers, { type: "text/html" });
    window.location.href = URL.createObjectURL(blob);
  } catch (err) {
    console.error(err);
    alert("Could not load the game: " + err.message);
    playBtn.textContent = "Play";
    loading = false;
  }
}

render();
