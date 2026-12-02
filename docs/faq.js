const faqItems = [
  {keys:["what is smart phc","about","project"],answer:"Smart PHC is an academic analytics prototype for Primary Health Centres. It explores outpatient visits, service demand, medicine utilisation, referrals and follow-ups through a structured dashboard concept."},
  {keys:["objective","purpose","why"],answer:"The objective is to make routine PHC operational information easier to review. The concept aims to support planning and reporting by turning structured records into clear summaries and trends."},
  {keys:["data","fields","dataset","information"],answer:"The synthetic dataset includes fields such as visit date, age group, area, gender, service category, service count, medicine, costing, referral status and follow-up status."},
  {keys:["real patient","patient data","privacy","synthetic"],answer:"No. This demonstration uses synthetic, sample data only. It does not contain real patient records or personal health information."},
  {keys:["power bi","dashboard","visual"],answer:"The Power BI dashboard concept is intended to show visit trends, service-category patterns, medicine-related summaries, referrals and follow-up status. Users can explore the data with filters such as date, age group and category."},
  {keys:["ai","artificial intelligence","insight"],answer:"AI assistance is intended to help explain patterns and summarise operational information. Any generated insight must be checked by a responsible human; it must not be used to diagnose or recommend treatment."},
  {keys:["medicine","stock"],answer:"Medicine-related fields can be summarised to help explore recorded utilisation patterns. This prototype is not a live inventory system and does not automatically recommend purchases or treatment."},
  {keys:["referral","follow up","follow-up"],answer:"The project can group records by referral and follow-up status, helping a team review which records are marked completed or pending in the sample dataset."},
  {keys:["technology","tools","built"],answer:"The project uses a synthetic dataset and Power BI for dashboard exploration. This website is a static HTML, CSS and JavaScript demonstration hosted with GitHub Pages."},
  {keys:["limitation","limitations","not do","clinical"],answer:"This is an academic prototype, not a deployed hospital information system. It does not connect to PHC records, provide medical advice, diagnose conditions or replace clinical judgement."},
  {keys:["sdg","sustainable development"],answer:"The project aligns most directly with SDG 3: Good Health and Well-being, especially the broader goal of strengthening access to essential health services. It also relates to data-informed public-service planning."},
  {keys:["who made","author","student","creator"],answer:"This Smart PHC concept was prepared as an academic project by Spoorthi S. Avadhani as part of an AI and technology learning journey."},
  {keys:["thank","thanks"],answer:"You're welcome! Ask another question whenever you're ready."},
  {keys:["hello","hi","hey"],answer:"Hello! Ask me about the Smart PHC objective, dataset, Power BI dashboard, AI-assisted insights or project limitations."}
];
const fallback = "I don't have a predefined answer for that yet. Try asking about the project objective, dataset, Power BI dashboard, AI assistance, synthetic data, referrals or limitations.";
const form = document.getElementById("chatForm");
const input = document.getElementById("userQuestion");
const messages = document.getElementById("chatMessages");
function addMessage(text, role) {
  const row = document.createElement("div"); row.className = "message " + role;
  const bubble = document.createElement("span"); bubble.className = "bubble"; bubble.textContent = text;
  const label = document.createElement("small"); label.textContent = role === "user" ? "You" : "Project Guide";
  row.append(bubble, label); messages.appendChild(row); messages.scrollTop = messages.scrollHeight;
}
function getAnswer(question) {
  const q = question.toLowerCase().replace(/[^a-z0-9\s-]/g," ");
  const match = faqItems.find(item => item.keys.some(key => q.includes(key)));
  return match ? match.answer : fallback;
}
function ask(question) {
  const clean = question.trim(); if (!clean) return;
  addMessage(clean, "user"); addMessage(getAnswer(clean), "bot"); input.value = ""; input.focus();
}
form.addEventListener("submit", event => { event.preventDefault(); ask(input.value); });
document.getElementById("suggestions").addEventListener("click", event => {
  if (event.target.matches("button")) ask(event.target.textContent);
});