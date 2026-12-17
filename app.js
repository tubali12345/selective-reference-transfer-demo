const factorNames = [
  "Ambient noise",
  "Foreground event",
  "Coloration",
  "Early reflections",
  "Late reverberation",
];

function makeAudio(source, label) {
  const audio = document.createElement("audio");
  audio.controls = true;
  audio.preload = "metadata";
  audio.setAttribute("aria-label", label);
  const file = document.createElement("source");
  file.src = source;
  file.type = "audio/wav";
  audio.append(file);
  audio.append("Your browser does not support WAV playback.");
  return audio;
}

function statePill(factor, action) {
  const item = document.createElement("li");
  item.className = `state ${action}`;
  const name = document.createElement("span");
  name.textContent = factor;
  const label = document.createElement("span");
  label.className = "state-label";
  label.textContent = action;
  item.append(name, label);
  return item;
}

function commandLabel(command) {
  if (command.every((action) => action === "copy")) return "Full copy";
  if (command.every((action) => action === "remove")) return "Full remove";
  const copies = command.includes("copy");
  const removes = command.includes("remove");
  if (copies && removes) return "Copy and remove";
  return copies ? "Copy" : "Remove";
}

function roleDescription(role, text) {
  const paragraph = document.createElement("p");
  paragraph.className = "scene-description";
  const name = document.createElement("strong");
  name.textContent = `${role}: `;
  paragraph.append(name, text);
  return paragraph;
}

function renderScene(sceneData, sceneIndex) {
  const group = document.createElement("section");
  group.className = "scene-group";
  group.setAttribute("aria-labelledby", `scene-${sceneIndex + 1}-title`);

  const scene = document.createElement("div");
  scene.className = "scene";
  const left = document.createElement("div");
  const kicker = document.createElement("p");
  kicker.className = "section-kicker";
  kicker.textContent = "Held-out listening example";
  const heading = document.createElement("h2");
  heading.id = `scene-${sceneIndex + 1}-title`;
  heading.textContent = sceneData.title;
  left.append(
    kicker,
    heading,
    roleDescription("Carrier", sceneData.carrierDescription),
    roleDescription("Reference", sceneData.referenceDescription),
  );

  const player = document.createElement("div");
  player.className = "player-panel";
  const carrierLabel = document.createElement("span");
  carrierLabel.className = "player-label";
  carrierLabel.textContent = "Listen to the carrier";
  const referenceLabel = document.createElement("span");
  referenceLabel.className = "player-label";
  referenceLabel.textContent = "Listen to the reference";
  player.append(
    carrierLabel,
    makeAudio(sceneData.carrier, `Carrier: ${sceneData.title}`),
    referenceLabel,
    makeAudio(sceneData.reference, `Reference: ${sceneData.title}`),
  );

  const grid = document.createElement("div");
  grid.className = "scene-grid";
  grid.append(left, player);
  scene.append(grid);

  const comparisonHeading = document.createElement("div");
  comparisonHeading.className = "section-heading";
  const headingText = document.createElement("div");
  const comparisonKicker = document.createElement("p");
  comparisonKicker.className = "section-kicker";
  comparisonKicker.textContent = "Keep, copy, and remove commands";
  const comparisonTitle = document.createElement("h2");
  comparisonTitle.textContent = "Listening comparisons";
  headingText.append(comparisonKicker, comparisonTitle);
  const count = document.createElement("p");
  count.className = "count";
  count.textContent = `${sceneData.requests.length} matched targets`;
  comparisonHeading.append(headingText, count);

  const examples = document.createElement("div");
  examples.className = "examples";
  sceneData.requests.forEach((example, index) => examples.append(renderExample(example, index)));
  group.append(scene, comparisonHeading, examples);
  return group;
}

function renderExample(example, index) {
  const card = document.createElement("article");
  card.className = "example-card";

  const header = document.createElement("div");
  header.className = "example-header";
  const number = document.createElement("span");
  number.className = "example-number";
  number.textContent = String(index + 1).padStart(2, "0");

  const headerText = document.createElement("div");
  const requestLabel = document.createElement("p");
  requestLabel.className = "request-label";
  requestLabel.textContent = `${commandLabel(example.command)} command`;
  const title = document.createElement("h3");
  title.textContent = example.title;
  const note = document.createElement("p");
  note.className = "example-note";
  note.textContent = example.note;
  const states = document.createElement("ul");
  states.className = "state-list";
  example.command.forEach((action, factor) => states.append(statePill(factorNames[factor], action)));
  headerText.append(requestLabel, title, note, states);
  header.append(number, headerText);

  const comparison = document.createElement("div");
  comparison.className = "audio-comparison";

  const outputPanel = document.createElement("div");
  outputPanel.className = "comparison-player";
  const outputTitle = document.createElement("h3");
  outputTitle.textContent = "Model output";
  const outputDescription = document.createElement("p");
  outputDescription.textContent = "The model receives the carrier, the reference, and the command.";
  outputPanel.append(
    outputTitle,
    outputDescription,
    makeAudio(example.output, `Model output: ${example.title}`),
  );

  const targetPanel = document.createElement("div");
  targetPanel.className = "comparison-player";
  const targetTitle = document.createElement("h3");
  targetTitle.textContent = "Exact target";
  const targetDescription = document.createElement("p");
  targetDescription.textContent =
    "The clean carrier speech rendered with the commanded carrier and reference factors.";
  targetPanel.append(
    targetTitle,
    targetDescription,
    makeAudio(example.target, `Exact target: ${example.title}`),
  );

  comparison.append(outputPanel, targetPanel);
  card.append(header, comparison);
  return card;
}

async function initialize() {
  const response = await fetch("samples.json");
  if (!response.ok) throw new Error(`Could not load samples.json (${response.status})`);
  const data = await response.json();
  const scenes = document.querySelector("#scenes");
  data.scenes.forEach((scene, index) => scenes.append(renderScene(scene, index)));

  document.addEventListener("play", (event) => {
    if (!(event.target instanceof HTMLAudioElement)) return;
    document.querySelectorAll("audio").forEach((audio) => {
      if (audio !== event.target) audio.pause();
    });
  }, true);
}

initialize().catch((error) => {
  const scenes = document.querySelector("#scenes");
  scenes.innerHTML = `<p class="notice">The examples could not be loaded: ${error.message}</p>`;
});
