var selected = "three";
window.localStorage.setItem("replit-pill-preference", "hidden");

function play() {
    console.log("Launching:", selected);

    var win = window.open("");
    if (!win) return;

    var allowPopupNavigation = false;
    var confirmPopupClose = function (event) {
        if (allowPopupNavigation) return;
        event.preventDefault();
        event.returnValue = "";
    };
    win.addEventListener("beforeunload", confirmPopupClose);

    win.document.body.style.margin = "0";
    win.document.body.style.height = "100vh";

    var iframe = win.document.createElement("iframe");
    iframe.style.border = "none";
    iframe.style.width = "100%";
    iframe.style.height = "100%";
    iframe.style.margin = "0";
    iframe.src = "mathProblems/" + selected + ".html";
    iframe.id = "screen";
    win.document.body.appendChild(iframe);

    // Add the back button only when this page is not itself embedded.
    if (window.self === window.top) {
        var back = win.document.createElement("button");
        back.textContent = "<--";
        back.style.position = "fixed";
        back.style.top = "10px";
        back.style.left = "10px";
        back.style.opacity = "50%";
        back.style.borderRadius = "20px";
        back.style.zIndex = "1000";
        back.onclick = function () {
            allowPopupNavigation = true;
            win.location.href = new URL("./", location.href).href;
        };
        win.document.body.appendChild(back);
    }

    // startVersion(selected);
    window.close();
}

/* =========================================================
   ADD OPTIONS HERE
   - label:       required
   - image:       required (URL or path)
   - description: optional (delete the line to hide it)
   ========================================================= */
const options = [
    {
        label: "Latest",
        image: "imgs/26.2.png",
        description: "26.2",
    },
    {
        label: "1.12.2",
        image: "imgs/1.12.2.png",
        description: "",
    },
    {
        label: "1.12.2 WASM",
        image: "imgs/1.12.2W.png",
        description: "WebAssembly",
    },
    {
        label: "1.8",
        image: "imgs/1.8.webp",
        description: "",
    },
    {
        label: "1.8 WASM",
        image: "imgs/1.8W.webp",
        description: "WebAssembly",
    }
];

/* ---------- Dropdown code (no need to edit) ---------- */
function createDropdown(root, options, onChange) {
    let selectedIndex = 0;
    let activeIndex = 0;

    root.innerHTML = `
    <button class="dropdown-toggle" type="button" aria-haspopup="listbox" aria-expanded="false"></button>
    <ul class="dropdown-menu" role="listbox"></ul>`;

    const toggle = root.querySelector(".dropdown-toggle");
    const menu = root.querySelector(".dropdown-menu");

    const arrowSVG = `<svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="white"
    stroke-width="3" stroke-linecap="square" aria-hidden="true"><polyline points="5,15 12,8 19,15"/></svg>`;

    const itemHTML = (o) => `
    <img class="option-img" src="${o.image}" alt="">
    <div class="option-info">
      <div class="option-label">${o.label}</div>
      ${o.description ? `<div class="option-desc">${o.description}</div>` : ""}
    </div>`;

    function renderToggle() {
        toggle.innerHTML = itemHTML(options[selectedIndex]) + arrowSVG;
    }

    function renderMenu() {
        menu.innerHTML = "";
        options.forEach((o, i) => {
            const li = document.createElement("li");
            li.className =
                "dropdown-item" + (i === selectedIndex ? " selected" : "");
            li.setAttribute("role", "option");
            li.innerHTML = itemHTML(o);
            li.addEventListener("click", () => select(i));
            li.addEventListener("mouseenter", () => setActive(i));
            menu.appendChild(li);
        });
    }

    function setActive(i) {
        activeIndex = i;
        [...menu.children].forEach((el, n) =>
            el.classList.toggle("active", n === i),
        );
        menu.children[i]?.scrollIntoView({ block: "nearest" });
    }

    function open() {
        root.classList.add("open");
        toggle.setAttribute("aria-expanded", "true");
        setActive(selectedIndex);
    }
    function close() {
        root.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
    }
    const isOpen = () => root.classList.contains("open");

    function select(i) {
        selectedIndex = i;
        renderToggle();
        renderMenu();
        close();
        onChange && onChange(options[i], i);
    }

    toggle.addEventListener("click", () => (isOpen() ? close() : open()));
    document.addEventListener("click", (e) => {
        if (!root.contains(e.target)) close();
    });

    root.addEventListener("keydown", (e) => {
        if (e.key === "Escape") close();
        else if (e.key === "ArrowDown") {
            e.preventDefault();
            isOpen() ? setActive((activeIndex + 1) % options.length) : open();
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            isOpen()
                ? setActive((activeIndex - 1 + options.length) % options.length)
                : open();
        } else if (e.key === "Enter" && isOpen()) {
            e.preventDefault();
            select(activeIndex);
        }
    });

    renderToggle();
    renderMenu();
}

createDropdown(document.getElementById("my-dropdown"), options, (option) => {
    console.log("Selected:", option.label);
    if (option.label == "Latest") {
        selected = "three"
    } else if (option.label == "1.12.2") {
        selected = "two"
    } else if (option.label == "1.12.2 WASM") {
        selected = "twoWASM"
    } else if (option.label == "1.8") {
        selected = "one"
    } else if (option.label == "1.8 WASM") {
        selected = "oneWASM"
    }
    
});

/* Demo-only helper: makes a colored square with a letter. Replace with real image paths. */
function demoImg(color, letter) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72">
    <rect width="72" height="72" fill="${color}"/>
    <text x="36" y="48" font-size="38" font-family="sans-serif" font-weight="700"
      text-anchor="middle" fill="#fff">${letter}</text></svg>`;
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}


