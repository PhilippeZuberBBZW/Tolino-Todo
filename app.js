(function () {
  "use strict";

  var STORAGE_KEY = "tolino-todo.tiles.v1";
  var icons = {
    toothbrush: '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M25 76 63 38"></path><path d="m57 32 12-12 17 17-12 12"></path><path d="m66 23 5-5m1 12 5-5m1 12 5-5"></path></svg>',
    bed: '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M16 74V35m0 29h68V47H38v17M16 47h22"></path><path d="M16 74v9m68-9v9"></path><path d="M21 47v-8h14v8"></path></svg>',
    food: '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="55" cy="55" r="27"></circle><circle cx="55" cy="55" r="17"></circle><path d="M16 27v25m-8-25v14c0 6 16 6 16 0V27m-8 25v29m54-54v54m0-54c-10 8-10 19 0 21"></path></svg>',
    book: '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 29C37 20 24 20 12 25v53c14-5 26-4 38 5 12-9 24-10 38-5V25c-12-5-25-5-38 4Z"></path><path d="M50 29v54M21 37c8-2 15-1 22 3m-22 8c8-2 15-1 22 3m36-14c-8-2-15-1-22 3m22 8c-8-2-15-1-22 3"></path></svg>',
    star: '<svg viewBox="0 0 100 100" aria-hidden="true"><path class="solid" d="m50 10 12 26 28 3-21 19 6 28-25-14-25 14 6-28L10 39l28-3z"></path></svg>',
    heart: '<svg viewBox="0 0 100 100" aria-hidden="true"><path class="solid" d="M50 83 17 51C-1 32 25 8 43 27l7 8 7-8c18-19 44 5 26 24Z"></path></svg>',
    sun: '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="18"></circle><path d="M50 9v13m0 56v13M9 50h13m56 0h13M21 21l9 9m40 40 9 9m0-58-9 9m-40 40-9 9"></path></svg>',
    ball: '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="39"></circle><path d="m50 34 15 11-6 18H41l-6-18Zm0 0V11m15 34 20-8M59 63l12 20M41 63 29 83M35 45 15 37"></path></svg>'
  };
  var iconNames = {
    toothbrush: "Zähneputzen",
    bed: "Bett",
    food: "Essen",
    book: "Bücher",
    star: "Stern",
    heart: "Herz",
    sun: "Sonne",
    ball: "Ball"
  };
  var defaultTiles = ["toothbrush", "bed", "food", "book"];
  var tilesElement = document.getElementById("tiles");
  var editButton = document.getElementById("edit-toggle");
  var editorElement = document.getElementById("editor");
  var pickerElement = document.getElementById("icon-picker");
  var doneButton = document.getElementById("done-button");
  var tiles = loadTiles();
  var editing = false;

  function loadTiles() {
    var saved;
    try {
      saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === null) {
        return defaultTiles.slice(0);
      }
    } catch (error) {
      window.alert("Der Browserspeicher ist nicht verfügbar. Änderungen können nicht dauerhaft gespeichert werden.");
      return defaultTiles.slice(0);
    }
    try {
      saved = JSON.parse(saved);
    } catch (error) {
      window.alert("Der gespeicherte Tagesplan ist beschädigt. Es werden die Beispielsymbole angezeigt.");
      return defaultTiles.slice(0);
    }
    if (!saved || Object.prototype.toString.call(saved) !== "[object Array]") {
      window.alert("Der gespeicherte Tagesplan ist ungültig. Es werden die Beispielsymbole angezeigt.");
      return defaultTiles.slice(0);
    }
    return saved.filter(function (name) {
      return Object.prototype.hasOwnProperty.call(icons, name);
    });
  }

  function saveTiles() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tiles));
      return true;
    } catch (error) {
      window.alert("Der Tagesplan konnte nicht gespeichert werden. Bitte prüfe den Speicherplatz im Browser.");
      return false;
    }
  }

  function makeIcon(name) {
    var wrapper = document.createElement("span");
    wrapper.innerHTML = icons[name];
    return wrapper.firstChild;
  }

  function renderTiles() {
    var i;
    var wrap;
    var tile;
    var controls;
    var button;

    while (tilesElement.firstChild) {
      tilesElement.removeChild(tilesElement.firstChild);
    }

    for (i = 0; i < tiles.length; i += 1) {
      if (editing) {
        wrap = document.createElement("div");
        wrap.className = "tile-wrap";
        tile = document.createElement("div");
        tile.className = "tile";
        tile.setAttribute("aria-label", "Symbol " + (i + 1));
        tile.appendChild(makeIcon(tiles[i]));
        wrap.appendChild(tile);

        controls = document.createElement("div");
        controls.className = "tile-controls";
        button = makeControl("←", "Nach links verschieben", "left", i);
        controls.appendChild(button);
        button = makeControl("×", "Kachel entfernen", "remove", i);
        controls.appendChild(button);
        button = makeControl("→", "Nach rechts verschieben", "right", i);
        controls.appendChild(button);
        wrap.appendChild(controls);
        tilesElement.appendChild(wrap);
      } else {
        tile = document.createElement("button");
        tile.className = "tile";
        tile.type = "button";
        tile.setAttribute("aria-label", "Kachel " + (i + 1) + " erledigt");
        tile.setAttribute("data-index", i);
        tile.appendChild(makeIcon(tiles[i]));
        tilesElement.appendChild(tile);
      }
    }
  }

  function makeControl(label, description, action, index) {
    var button = document.createElement("button");
    button.className = "tile-control";
    button.type = "button";
    button.appendChild(document.createTextNode(label));
    button.setAttribute("aria-label", description);
    button.setAttribute("data-action", action);
    button.setAttribute("data-index", index);
    return button;
  }

  function renderPicker() {
    var name;
    var button;
    while (pickerElement.firstChild) {
      pickerElement.removeChild(pickerElement.firstChild);
    }
    for (name in icons) {
      if (Object.prototype.hasOwnProperty.call(icons, name)) {
        button = document.createElement("button");
        button.className = "icon-choice";
        button.type = "button";
        button.setAttribute("aria-label", iconNames[name] + " hinzufügen");
        button.setAttribute("data-icon", name);
        button.appendChild(makeIcon(name));
        pickerElement.appendChild(button);
      }
    }
  }

  function setEditing(value) {
    editing = value;
    editorElement.hidden = !editing;
    editButton.hidden = editing;
    renderTiles();
  }

  tilesElement.addEventListener("click", function (event) {
    var target = event.target;
    var index;
    var action;
    var temporary;

    while (target && target !== tilesElement && !target.getAttribute("data-index")) {
      target = target.parentNode;
    }
    if (!target || target === tilesElement) {
      return;
    }
    index = parseInt(target.getAttribute("data-index"), 10);
    if (isNaN(index) || index < 0 || index >= tiles.length) {
      return;
    }

    if (!editing) {
      tiles.splice(index, 1);
      saveTiles();
      renderTiles();
      return;
    }

    action = target.getAttribute("data-action");
    if (action === "remove") {
      tiles.splice(index, 1);
    } else if (action === "left" && index > 0) {
      temporary = tiles[index - 1];
      tiles[index - 1] = tiles[index];
      tiles[index] = temporary;
    } else if (action === "right" && index < tiles.length - 1) {
      temporary = tiles[index + 1];
      tiles[index + 1] = tiles[index];
      tiles[index] = temporary;
    } else {
      return;
    }
    saveTiles();
    renderTiles();
  });

  pickerElement.addEventListener("click", function (event) {
    var target = event.target;
    var iconName;
    while (target && target !== pickerElement && !target.getAttribute("data-icon")) {
      target = target.parentNode;
    }
    if (!target || target === pickerElement) {
      return;
    }
    iconName = target.getAttribute("data-icon");
    if (Object.prototype.hasOwnProperty.call(icons, iconName)) {
      tiles.push(iconName);
      saveTiles();
      renderTiles();
    }
  });

  editButton.addEventListener("click", function () {
    setEditing(true);
  });

  doneButton.addEventListener("click", function () {
    setEditing(false);
  });

  renderPicker();
  renderTiles();
}());
