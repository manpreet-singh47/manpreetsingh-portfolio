// Career-positioning copy: emphasize full-stack and AI application engineering
// without making claims about employers, dates, or unverified customer metrics.
document.title = "Manpreet Singh — Full-Stack + AI Engineer";
const meta = document.querySelector('meta[name="description"]');
if (meta) meta.content = "Manpreet Singh is a full-stack software engineer building web, mobile, and AI-powered applications.";

const introTag = document.querySelector(".intro-tag");
if (introTag) introTag.textContent = "FULL-STACK + AI APPLICATION ENGINEER";

const heroLines = document.querySelectorAll(".hero h1 .line");
if (heroLines[0]) heroLines[0].textContent = "PRODUCTS THAT";
if (heroLines[1]) heroLines[1].innerHTML = "FEEL ALIVE<span class=\"period\">.</span>";
const heroSub = document.querySelector(".hero-sub");
if (heroSub) heroSub.textContent = "MANPREET SINGH · WEB · MOBILE · AI SYSTEMS";

const portrait = document.querySelector(".about-portrait");
if (portrait) portrait.alt = "Manpreet Singh, full-stack and AI application engineer";
const introHeading = document.querySelector(".intro-copy h2");
if (introHeading) introHeading.innerHTML = "FULL-STACK.<br><em>AI SYSTEMS.</em><br><span class=\"intro-mobile-line\">MOBILE APPS.</span>";
const introCopy = document.querySelector(".intro-copy > p:not(.small-accent)");
if (introCopy) introCopy.textContent = "I build web and mobile products end to end—from interfaces and APIs to AI features, retrieval workflows, and production-ready experiences.";

const skillDetails = document.querySelectorAll("#skillsAccordion details");
const skillCopy = [
  ["Full-stack development", "REACT · NODE · APIs", "I build product features end to end across React interfaces, Node.js and Express APIs, authentication, database workflows, and production debugging."],
  ["AI application engineering", "LLMs · RAG · AGENTS", "I integrate language models, embeddings, vector search, document processing, conversational interfaces, prompt workflows, and tool-calling agents into useful products."],
  ["Mobile app development", "REACT NATIVE · iOS · ANDROID", "I build and maintain cross-platform React Native applications with API integration, smooth interactions, dependable releases, and practical user experiences."]
];
skillDetails.forEach((detail, index) => {
  const values = skillCopy[index];
  if (!values) return;
  const title = detail.querySelector("summary strong");
  const metaText = detail.querySelector(".summary-meta");
  const body = detail.querySelector(".detail-body");
  if (title) title.textContent = values[0];
  if (metaText) metaText.textContent = values[1];
  if (body) body.textContent = values[2];
});

// Keep the presentation free of full-stop punctuation while preserving code and URLs.
const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
const visibleText = [];
while (textWalker.nextNode()) visibleText.push(textWalker.currentNode);
visibleText.forEach((node) => {
  node.nodeValue = node.nodeValue.replaceAll(".", "");
});
