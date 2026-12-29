(() => {
  const project = JSON.parse(document.getElementById("case-study-data").textContent);
  document.title = `${project.title} | Polugari Manohar`;

  document.querySelector("[data-tier]").textContent = `${project.tier} project`;
  document.querySelector("[data-title]").textContent = project.title;
  document.querySelector("[data-summary]").textContent = project.summary;

  const tags = document.querySelector("[data-stack]");
  for (const technology of project.stack) {
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = technology;
    tags.append(tag);
  }

  const sections = document.querySelector("[data-sections]");
  function addTextSection(title, text) {
    if (!text) return;
    const section = document.createElement("section");
    section.className = "panel";
    const heading = document.createElement("h2");
    heading.textContent = title;
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    section.append(heading, paragraph);
    sections.append(section);
  }

  function addListSection(title, items, ordered) {
    if (!items || items.length === 0) return;
    const section = document.createElement("section");
    section.className = "panel";
    const heading = document.createElement("h2");
    heading.textContent = title;
    const list = document.createElement(ordered ? "ol" : "ul");
    for (const item of items) {
      const entry = document.createElement("li");
      entry.textContent = item;
      list.append(entry);
    }
    section.append(heading, list);
    sections.append(section);
  }

  addTextSection("Problem", project.problem);
  addTextSection("Solution", project.solution);
  addListSection("Architecture and workflow", project.flow, true);
  addListSection("Features", project.feat, false);
  addTextSection("My contribution", project.contribution);
  addListSection("Limitations and next steps", project.limits, false);

  const actions = document.querySelector("[data-actions]");
  for (const [label, url] of [
    ["GitHub repository", project.repo],
    ["Browser demo", project.demo],
    ["Project site", project.site]
  ]) {
    if (!url) continue;
    const link = document.createElement("a");
    link.className = `button${label === "GitHub repository" ? " secondary" : ""}`;
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = `${label} ↗`;
    actions.append(link);
  }
})();
