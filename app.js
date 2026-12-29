(function(){
  "use strict";
  var KEY = "piano-arezzo-v1";

  function uid(){ return "n" + Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-3); }

  function defaultData(){ return window.PIANO_DEFAULT(); }

  var data;
  try {
    var raw = localStorage.getItem(KEY);
    data = raw ? JSON.parse(raw) : defaultData();
    if (!Array.isArray(data) || !data.length) data = defaultData();
  } catch(e){ data = defaultData(); }

  var app = document.getElementById("app");
  var closed = {};

  function save(){
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch(e){}
  }

  function walk(nodes, fn){
    nodes.forEach(function(n){ fn(n); if (n.children && n.children.length) walk(n.children, fn); });
  }

  function stats(){
    var total = 0, done = 0;
    walk(data, function(n){ if (!n.children || !n.children.length){ total++; if (n.done) done++; } else if (n.done) { done++; total++; } });
    return { total: total, done: done };
  }

  function updateProgress(){
    var s = stats();
    var pct = s.total ? Math.round(s.done * 100 / s.total) : 0;
    document.getElementById("progbar").style.width = pct + "%";
    document.getElementById("count").textContent = s.done + "/" + s.total + " (" + pct + "%)";
  }

  function el(tag, cls, text){
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function findNode(id){
    var res = null;
    walk(data, function(n){ if (n.id === id) res = n; });
    return res;
  }
  function removeNode(id){
    function rec(nodes){
      for (var i = 0; i < nodes.length; i++){
        if (nodes[i].id === id){ nodes.splice(i, 1); return true; }
        if (nodes[i].children && rec(nodes[i].children)) return true;
      }
      return false;
    }
    rec(data);
  }

  function hasKids(n){ return n.children && n.children.length > 0; }

  function renderTask(n, parent){
    var li = el("li", "row" + (n.done ? " done" : ""));
    var tick = el("button", "tick", "✓");
    tick.setAttribute("aria-label", n.done ? "Fatto" : "Da fare");
    tick.onclick = function(){ n.done = !n.done; save(); render(); };
    var txt = el("div", "txt", n.text);
    var rm = el("button", "rm", "×");
    rm.setAttribute("aria-label", "Elimina");
    rm.onclick = function(){
      if (confirm("Eliminare: " + n.text + " ?")) { removeNode(n.id); save(); render(); }
    };
    li.appendChild(tick); li.appendChild(txt); li.appendChild(rm);
    return li;
  }

  function renderSub(n, ul){
    var li = el("li");
    var box = el("div", "subblock");
    var head = el("div", "subhead");
    var st = el("div", "st", n.text);
    var rm = el("button", "rm", "×");
    rm.setAttribute("aria-label", "Elimina gruppo");
    rm.onclick = function(){
      if (confirm("Eliminare il gruppo: " + n.text + " ?")) { removeNode(n.id); save(); render(); }
    };
    head.appendChild(st); head.appendChild(rm);
    box.appendChild(head);

    var subul = el("ul");
    n.children.forEach(function(c){ subul.appendChild(renderTask(c, n)); });
    box.appendChild(subul);

    var add = el("div", "add");
    var inp = el("input");
    inp.placeholder = "Aggiungi cosa da fare…";
    inp.setAttribute("aria-label", "Nuova cosa da fare");
    var btn = el("button", "ghost", "+");
    var addTask = function(){
      var v = inp.value.trim();
      if (!v) return;
      var node = { id: uid(), text: v, done: false, children: [] };
      n.children.push(node); save(); render();
    };
    btn.onclick = addTask;
    inp.addEventListener("keydown", function(e){ if (e.key === "Enter"){ addTask(); } });
    add.appendChild(inp); add.appendChild(btn);
    box.appendChild(add);
    li.appendChild(box);
    ul.appendChild(li);
  }

  function renderCard(cat){
    var card = el("div", "card" + (closed[cat.id] ? " closed" : ""));
    card.style.borderLeftColor = cat.color || "var(--accent)";
    var head = el("div", "head");
    var tw = el("div", "tw", "▾");
    var ttl = el("div", "ttl", cat.text);
    var badge = el("div", "badge", cat.children.length + "");
    head.appendChild(tw); head.appendChild(ttl); head.appendChild(badge);
    head.onclick = function(){ closed[cat.id] = !closed[cat.id]; card.classList.toggle("closed"); };

    var body = el("div", "body");
    var ul = el("ul");
    cat.children.forEach(function(ch){
      if (hasKids(ch)) renderSub(ch, ul);
      else ul.appendChild(renderTask(ch, cat));
    });
    body.appendChild(ul);

    var add = el("div", "add");
    var inp = el("input");
    inp.placeholder = "Nuova cosa da fare…";
    inp.setAttribute("aria-label", "Nuova cosa da fare");
    var btn = el("button", "", "+");
    var addTask = function(){
      var v = inp.value.trim();
      if (!v) return;
      cat.children.push({ id: uid(), text: v, done: false, children: [] });
      save(); render();
    };
    btn.onclick = addTask;
    inp.addEventListener("keydown", function(e){ if (e.key === "Enter") addTask(); });
    add.appendChild(inp); add.appendChild(btn);
    body.appendChild(add);

    var addSub = el("div", "add");
    var btnSub = el("button", "ghost", "+ gruppo");
    btnSub.title = "Aggiungi un sotto-gruppo con più cose dentro";
    btnSub.onclick = function(){
      var name = prompt("Nome del sotto-gruppo:", "");
      if (name === null) return;
      name = name.trim() || "Sotto-gruppo";
      cat.children.push({ id: uid(), text: name, done: false, children: [] });
      save(); render();
    };
    addSub.appendChild(btnSub);
    body.appendChild(addSub);

    card.appendChild(head); card.appendChild(body);
    return card;
  }

  function render(){
    app.innerHTML = "";
    data.forEach(function(cat){ app.appendChild(renderCard(cat)); });
    updateProgress();
  }

  document.getElementById("btnAddCat").onclick = function(){
    var name = prompt("Nome del nuovo argomento:", "");
    if (name === null) return;
    name = name.trim() || "Nuovo argomento";
    var colors = ["var(--c1)", "var(--c2)", "var(--c3)", "var(--c4)", "var(--c5)"];
    data.push({ id: uid(), text: name, color: colors[data.length % colors.length], children: [] });
    save(); render();
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  };

  var dlg = document.getElementById("dlg");
  var dlgTitle = document.getElementById("dlgTitle");
  var dlgText = document.getElementById("dlgText");
  var dlgAction = document.getElementById("dlgAction");
  document.getElementById("dlgCancel").onclick = function(){ dlg.close(); };
  var mode = "exp";

  document.getElementById("btnExport").onclick = function(){
    mode = "exp";
    dlgTitle.textContent = "Esporta (copia il testo e salvalo come nota)";
    dlgText.value = JSON.stringify(data, null, 2);
    dlgText.readOnly = true;
    dlgAction.textContent = "Copia";
    dlg.showModal();
  };
  document.getElementById("btnImport").onclick = function(){
    mode = "imp";
    dlgTitle.textContent = "Importa (incolla il testo esportato)";
    dlgText.value = "";
    dlgText.readOnly = false;
    dlgAction.textContent = "Importa";
    dlg.showModal();
  };
  dlgAction.onclick = function(){
    if (mode === "exp"){
      dlgText.select();
      try { navigator.clipboard.writeText(dlgText.value); dlgAction.textContent = "Copiato!"; }
      catch(e){ document.execCommand("copy"); dlgAction.textContent = "Copiato!"; }
      setTimeout(function(){ dlgAction.textContent = "Copia"; }, 1500);
    } else {
      try {
        var parsed = JSON.parse(dlgText.value);
        if (!Array.isArray(parsed) || !parsed.length) throw new Error("Formato non valido");
        data = parsed; save(); render(); dlg.close();
      } catch(e){ alert("Testo non valido: " + e.message); }
    }
  };

  document.getElementById("btnReset").onclick = function(){
    if (confirm("Riportare tutto alla lista iniziale? Perderai le spunte e le modifiche.")){
      data = defaultData(); save(); render();
    }
  };

  render();

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.protocol === "http:")) {
    window.addEventListener("load", function(){
      navigator.serviceWorker.register("sw.js").catch(function(){});
    });
  }
})();
