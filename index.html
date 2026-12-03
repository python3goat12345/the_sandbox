(() => {
  "use strict";

  const STORAGE = {
    credits: "sandbox_credits_v1",
    trailerRewards: "sandbox_trailer_rewards_v1",
    unlockedModels: "sandbox_unlocked_models_v1",
    easterEggs: "sandbox_easter_eggs_v1"
  };

  const $ = (selector) => document.querySelector(selector);
  const state = { credits: 0, trailerRewards: {}, unlockedModels: {}, easterEggs: {} };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch { return fallback; }
  }

  function saveJSON(key, value) { localStorage.setItem(key, JSON.stringify(value)); }

  function loadState() {
    const saved = localStorage.getItem(STORAGE.credits);
    if (saved === null) {
      state.credits = Number(SANDBOX_DATA.site.startingCredits || 0);
      localStorage.setItem(STORAGE.credits, String(state.credits));
    } else {
      state.credits = Math.max(0, Number(saved) || 0);
    }
    state.trailerRewards = loadJSON(STORAGE.trailerRewards, {});
    state.unlockedModels = loadJSON(STORAGE.unlockedModels, {});
    state.easterEggs = loadJSON(STORAGE.easterEggs, {});
  }

  function updateCreditDisplay() {
    const el = $("#credit-balance");
    if (el) el.textContent = state.credits;
  }

  function setCredits(amount) {
    state.credits = Math.max(0, Math.floor(Number(amount) || 0));
    localStorage.setItem(STORAGE.credits, String(state.credits));
    updateCreditDisplay();
  }

  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove("hidden");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.add("hidden"), 2600);
  }

  function addCredits(amount, reason = "") {
    const value = Math.max(0, Math.floor(Number(amount) || 0));
    if (!value) return;
    setCredits(state.credits + value);
    showToast(`+${value} SC${reason ? ` // ${reason}` : ""}`);
  }

  function spendCredits(amount) {
    const value = Math.max(0, Math.floor(Number(amount) || 0));
    if (state.credits < value) return false;
    setCredits(state.credits - value);
    return true;
  }

  function applySiteSettings() {
    document.title = `${SANDBOX_DATA.site.title} // Official Movie Site`;
    const title = $("#site-title"), tagline = $("#site-tagline"), footer = $("#footer-status");
    if (title) { title.textContent = SANDBOX_DATA.site.title; title.dataset.text = SANDBOX_DATA.site.title; }
    if (tagline) tagline.textContent = SANDBOX_DATA.site.tagline;
    if (footer) footer.textContent = SANDBOX_DATA.site.status;
  }

  function safeImage(image, alt) {
    const wrap = document.createElement("div");
    wrap.className = "image-placeholder";

    if (!image) {
      wrap.innerHTML = "<span>IMAGE FILE<br>COMING SOON</span>";
      return wrap;
    }

    const img = document.createElement("img");
    img.alt = alt;
    img.loading = "lazy";
    img.src = image;
    img.onerror = () => { wrap.innerHTML = "<span>IMAGE FILE<br>COMING SOON</span>"; };
    wrap.appendChild(img);
    return wrap;
  }

  function youtubeEmbed(url) {
    try {
      const parsed = new URL(url);
      let id = "";
      if (parsed.hostname.includes("youtu.be")) id = parsed.pathname.replace("/", "");
      else if (parsed.hostname.includes("youtube.com")) id = parsed.searchParams.get("v") || "";
      return id ? `https://www.youtube.com/embed/${id}?autoplay=1` : "";
    } catch { return ""; }
  }

  function openMedia(title, source) {
    const modal = $("#video-player"), video = $("#main-video"), youtube = $("#youtube-player"), heading = $("#video-title");
    if (!modal || !video || !youtube || !heading) return;

    heading.textContent = title;
    video.pause();
    video.removeAttribute("src");
    video.classList.add("hidden");
    youtube.src = "";
    youtube.classList.add("hidden");

    const embed = youtubeEmbed(source);
    if (embed) {
      youtube.src = embed;
      youtube.classList.remove("hidden");
    } else {
      video.src = source;
      video.classList.remove("hidden");
    }

    modal.classList.remove("hidden");
    document.body.classList.add("modal-open");
  }

  function closeMedia() {
    const modal = $("#video-player"), video = $("#main-video"), youtube = $("#youtube-player");
    if (!modal) return;
    if (video) { video.pause(); video.removeAttribute("src"); }
    if (youtube) youtube.src = "";
    modal.classList.add("hidden");
    document.body.classList.remove("modal-open");
  }

  function buildTrailer() {
    const container = $("#trailer-container");
    if (!container) return;
    const trailer = SANDBOX_DATA.trailer;
    container.innerHTML = "";

    const card = document.createElement("article");
    card.className = "card media-card trailer-card";
    const imageWrap = document.createElement("div");
    imageWrap.className = "image-wrap";
    imageWrap.appendChild(safeImage(trailer.thumbnail, trailer.title));

    const body = document.createElement("div");
    body.className = "card-body";
    body.innerHTML = `<span class="card-code">PUBLIC TRANSMISSION</span><h3>${trailer.title}</h3><p>${trailer.description}</p>`;

    const button = document.createElement("button");
    button.className = "secondary-button";
    if (trailer.released && trailer.video) {
      button.textContent = state.trailerRewards.main ? "WATCH TRAILER" : "WATCH TRAILER // +10 SC";
      button.addEventListener("click", () => {
        if (!state.trailerRewards.main) {
          state.trailerRewards.main = true;
          saveJSON(STORAGE.trailerRewards, state.trailerRewards);
          addCredits(trailer.reward || 10, "TRAILER REWARD");
          buildTrailer();
        }
        openMedia(trailer.title, trailer.video);
      });
    } else {
      button.textContent = "COMING SOON";
      button.disabled = true;
    }

    body.appendChild(button);
    card.append(imageWrap, body);
    container.appendChild(card);
  }

  function buildCharacters() {
    const container = $("#character-container");
    if (!container) return;
    container.innerHTML = "";

    SANDBOX_DATA.characters.forEach((character) => {
      const card = document.createElement("article");
      card.className = `card character-card${character.classified ? " classified" : ""}`;

      const imageWrap = document.createElement("div");
      imageWrap.className = "image-wrap";
      imageWrap.appendChild(safeImage(character.image, character.name));

      if (character.classified) {
        const ribbon = document.createElement("div");
        ribbon.className = "classified-ribbon";
        ribbon.textContent = "CLASSIFIED";
        imageWrap.appendChild(ribbon);
      }

      const body = document.createElement("div");
      body.className = "card-body";
      body.innerHTML = `<span class="card-code">${character.classified ? "ACCESS RESTRICTED" : "SUBJECT FILE"}</span><h3>${character.name}</h3><p>${character.description}</p>`;

      card.append(imageWrap, body);
      container.appendChild(card);
    });
  }

  function downloadFile(file) {
    const a = document.createElement("a");
    a.href = file;
    a.download = "";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function buildModels() {
    const container = $("#model-container");
    if (!container) return;
    container.innerHTML = "";

    SANDBOX_DATA.models.forEach((model) => {
      const unlocked = !!state.unlockedModels[model.id];
      const card = document.createElement("article");
      card.className = "card model-card";

      const imageWrap = document.createElement("div");
      imageWrap.className = "image-wrap";
      imageWrap.appendChild(safeImage(model.image, model.name));

      if (!model.released) {
        const overlay = document.createElement("div");
        overlay.className = "locked-overlay";
        overlay.textContent = model.id === "reflight-model" ? "CLASSIFIED" : "COMING SOON";
        imageWrap.appendChild(overlay);
      }

      let status = "COMING SOON";
      if (model.id === "reflight-model") status = "CLASSIFIED";
      else if (model.released && unlocked) status = "UNLOCKED";
      else if (model.released) status = `${model.cost} SC`;

      const body = document.createElement("div");
      body.className = "card-body";
      body.innerHTML = `<span class="card-code">STATUS: ${status}</span><h3>${model.name}</h3><p>${model.description}</p>`;

      const button = document.createElement("button");
      button.className = "secondary-button";

      if (!model.released) {
        button.textContent = model.id === "reflight-model" ? "ACCESS DENIED" : "COMING SOON";
        button.disabled = true;
      } else if (unlocked) {
        button.textContent = model.file ? "DOWNLOAD FILE" : "FILE COMING SOON";
        button.disabled = !model.file;
        if (model.file) button.addEventListener("click", () => downloadFile(model.file));
      } else {
        button.textContent = `UNLOCK // ${model.cost} SC`;
        button.addEventListener("click", () => {
          if (!spendCredits(model.cost)) {
            showToast("NOT ENOUGH SANDBOX CREDITS");
            return;
          }
          state.unlockedModels[model.id] = true;
          saveJSON(STORAGE.unlockedModels, state.unlockedModels);
          showToast(`${model.name.toUpperCase()} // UNLOCKED`);
          buildModels();
        });
      }

      body.appendChild(button);
      card.append(imageWrap, body);
      container.appendChild(card);
    });
  }

  function terminalPrint(message) {
    const out = $("#terminal-output");
    if (!out) return;
    out.innerHTML += `<div>${message}</div>`;
    out.scrollTop = out.scrollHeight;
  }

  function escapeHTML(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  function awardEgg(id, amount, label) {
    if (state.easterEggs[id]) {
      terminalPrint("REWARD ALREADY CLAIMED.");
      return;
    }
    state.easterEggs[id] = true;
    saveJSON(STORAGE.easterEggs, state.easterEggs);
    addCredits(amount, label);
    terminalPrint(`REWARD AUTHORIZED: +${amount} SC`);
  }

  function runCommand(command) {
    const cmd = command.trim().toLowerCase();
    if (!cmd) return;
    terminalPrint(`<span class="terminal-command">&gt; ${escapeHTML(command)}</span>`);

    switch (cmd) {
      case "help":
        terminalPrint("COMMANDS: help, subjects, emma, leo, morty, frame, assistant, reflight, songs, series, credits, fabrication, clear");
        break;
      case "subjects":
        terminalPrint("SUBJECT FILES: EMMA // LEO // MORTY // FRAME // ASSISTANT // ████████");
        break;
      case "emma":
        terminalPrint("EMMA // STATUS: ACTIVE // ACCESS LEVEL: PUBLIC");
        break;
      case "leo":
        terminalPrint("LEO // STATUS: ACTIVE // SARCASM FILTER: OFFLINE");
        break;
      case "morty":
        terminalPrint("MORTY // STATUS: ACTIVE // MEDIA PREFERENCES: QUESTIONABLE");
        break;
      case "frame":
        terminalPrint("FRAME // ENTITY STATUS: ACTIVE");
        terminalPrint("MEMORY INDEX: INCOMPLETE");
        terminalPrint("EARLIEST RECORDS: [MISSING]");
        break;
      case "assistant":
        terminalPrint("ASSISTANT // STATUS: AVAILABLE!");
        terminalPrint("ASSISTANCE QUALITY: NOT GUARANTEED.");
        break;
      case "reflight":
        terminalPrint("ACCESS DENIED.");
        terminalPrint("WARNING: UNKNOWN PROCESS RESPONDED.");
        terminalPrint("...JUST LISTEN.");
        break;
      case "songs":
        terminalPrint("AUDIO FILES: JUST LISTEN // THEN LISTEN // LOOK WHO'S LISTENING NOW? // ORDINARY AGAIN // BACK TO LIFE!");
        break;
      case "series":
        terminalPrint("MOVIE 01: IN PRODUCTION");
        terminalPrint("MOVIE 02: FILE EXISTS // CONTENT CLASSIFIED");
        terminalPrint("MOVIE 03+: UNCONFIRMED");
        break;
      case "credits":
        terminalPrint(`CURRENT BALANCE: ${state.credits} SC`);
        break;
      case "fabrication":
        terminalPrint("FABRICATION NODE ONLINE.");
        break;
      case "coin":
      case "coins":
      case "free money":
        terminalPrint("...YOU REALLY TRIED THAT?");
        awardEgg("terminal_coin", 5, "TERMINAL EASTER EGG");
        break;
      case "455":
        terminalPrint("ADMIN CREDIT SEQUENCE DETECTED.");
        terminalPrint("AUTHORIZATION CODE ACCEPTED.");
        awardEgg("secret_455", 500, "HIDDEN 455 CODE");
        break;
      case "605":
      case "6:05":
        terminalPrint("TIMESTAMP FOUND: 18:05:00");
        terminalPrint("SOURCE: [REDACTED]");
        terminalPrint("ACTIVITY SPIKE: 9847%");
        terminalPrint("DESTINATION: UNKNOWN");
        break;
      case "clear":
        $("#terminal-output").innerHTML = "SANDBOX ARCHIVE TERMINAL v2.0<br>";
        break;
      default:
        terminalPrint(`UNKNOWN COMMAND: ${escapeHTML(command)}`);
    }
  }

  function setupTerminal() {
    const input = $("#terminal-input");
    if (!input) return;
    input.addEventListener("keydown", (event) => {
      if (event.key !== "Enter") return;
      const value = input.value;
      input.value = "";
      runCommand(value);
    });
  }

  function setupNavigation() {
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", (event) => {
        const target = document.querySelector(link.getAttribute("href"));
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  function bootSequence() {
    const screen = $("#boot-screen"), text = $("#boot-text");
    if (!screen || !text) return;
    const lines = [
      "CONNECTING TO SANDBOX...",
      "LOCATING ORIGINAL SERVER...",
      "SERVER FOUND.",
      "VERIFYING VISITOR...",
      "MOVIE ARCHIVE ONLINE.",
      "SUBJECT DATABASE ONLINE.",
      "FABRICATION NODE ONLINE.",
      "AUDIO ARCHIVE ONLINE.",
      "UNKNOWN PROCESS DETECTED.",
      "SOURCE: ████████",
      "IGNORING WARNING...",
      "CONNECTION ESTABLISHED."
    ];
    let i = 0;
    function next() {
      if (i < lines.length) {
        text.textContent += lines[i] + "\n";
        i += 1;
        setTimeout(next, 90);
      } else {
        setTimeout(() => {
          screen.classList.add("boot-hidden");
          setTimeout(() => { screen.style.display = "none"; }, 600);
        }, 350);
      }
    }
    next();
  }

  function randomGlitch() {
    const title = $("#site-title");
    if (!title) return;
    setInterval(() => {
      title.classList.add("glitch-active");
      setTimeout(() => title.classList.remove("glitch-active"), 140);
    }, 6000);
  }

  function setupModal() {
    const close = $("#close-video"), modal = $("#video-player");
    if (close) close.addEventListener("click", closeMedia);
    if (modal) modal.addEventListener("click", (event) => {
      if (event.target.id === "video-player") closeMedia();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMedia();
    });
  }

  function init() {
    loadState();
    updateCreditDisplay();
    applySiteSettings();
    buildTrailer();
    buildCharacters();
    buildModels();
    setupTerminal();
    setupNavigation();
    setupModal();
    randomGlitch();
    bootSequence();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
