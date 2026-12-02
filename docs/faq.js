const faqItems = [
  {keys:["what is smart phc","about","project","overview"],answer:"Smart PHC is an academic analytics prototype for Primary Health Centres. It explores outpatient visits, service demand, medicine utilisation, referrals and follow-ups through a structured dashboard concept."},
  {keys:["objective","purpose","why","goal","aim"],answer:"The objective is to make routine PHC operational information easier to review. The concept aims to support planning and reporting by turning structured records into clear summaries and trends."},
  {keys:["problem","gap","challenge","need"],answer:"PHCs record visits in registers and separate spreadsheets, so monthly reporting is manual, error-prone and hard to filter by period, age group or service. Smart PHC shows how that data can be organised into one interactive dashboard."},
  {keys:["data","fields","dataset","information","column"],answer:"The synthetic dataset has 1,200 visit records for 2025 and 10 fields: Visit_ID, Visit_Date, Age_Group, Gender, Area, Service_Category, Medicine_Category, Referral_Status, Follow_Up_Status and Cost_Incurred_INR."},
  {keys:["real patient","patient data","privacy","synthetic","safe","confidential"],answer:"No. This demonstration uses synthetic, sample data only. It does not contain real patient records, names, phone numbers or ABHA IDs. Only aggregated tables are used in AI prompts."},
  {keys:["total visit","how many visit","number of visit","footfall","1200","1,200"],answer:"The sample dataset has 1,200 synthetic outpatient visits recorded from 1 January to 31 December 2025."},
  {keys:["average cost","avg cost","cost","expense","rupee","inr"],answer:"In the sample data, the average cost per visit is about ₹76.50 and the total is about ₹91,804. These costs are illustrative, not real."},
  {keys:["referral rate","referred","refer"],answer:"In the sample data, 151 of 1,200 visits were referred onward, a referral rate of 12.6%. It is calculated as visits with Referral_Status = Yes divided by total visits."},
  {keys:["referral","follow up","follow-up","followup","overdue","pending"],answer:"In the sample data, 374 follow-ups are completed, 223 are due, 154 are overdue and 449 are not required. So 377 visits (31.4%) have a follow-up due or overdue. The dashboard groups records by referral and follow-up status."},
  {keys:["service","general opd","opd","fever","immunization","immunisation","ncd","maternal","health education"],answer:"In the sample data, General OPD is the largest service with 424 visits (35%), followed by Fever/Acute Illness (222), NCD Screening (173), Maternal & Child Health (158), Immunization (132) and Health Education (91)."},
  {keys:["ward","area","location","busiest"],answer:"In the sample data, Ward A has the most visits (281), then Ward B (263), Ward D (243), Ward C (227) and Ward E (186). Ward A also has the most overdue follow-ups (37)."},
  {keys:["month","trend","seasonal","monthly","peak","lowest"],answer:"In the sample data, monthly visits range from 76 in May (lowest) to 116 in June (highest). February (115) and October (111) are also high months."},
  {keys:["age","gender","female","male","demograph"],answer:"In the sample data, the 18-39 age group has the most visits (617). By gender there are 650 female, 533 male and 17 other or not recorded visits."},
  {keys:["power bi","dashboard","visual","chart","slicer","filter","dax","kpi"],answer:"The Power BI dashboard shows KPI cards (total visits, average cost, referral rate, overdue follow-ups), a monthly trend line, bar charts by service, area, medicine and follow-up status, and slicers such as area, service category and gender."},
  {keys:["ai","artificial intelligence","insight","chatgpt","copilot"],answer:"AI assistance is intended to help explain patterns and summarise operational information. Any generated insight must be checked by a responsible human against the dashboard; it must not be used to diagnose or recommend treatment."},
  {keys:["medicine","stock","drug","antibiotic","antipyretic","analgesic"],answer:"In the sample data, medicine categories are Antipyretic (192), Analgesic (189), Antibiotic (150), Iron/Folic Acid (143) and Antihypertensive (105), with 421 visits having no medicine recorded. This is not a live inventory system and does not recommend purchases or treatment."},
  {keys:["technology","tools","built","excel","power query","github","stack"],answer:"The project uses Excel with Power Query for cleaning, Power BI with DAX for the dashboard, and AI tools for plain-language summaries. This website is a static HTML, CSS and JavaScript demonstration hosted with GitHub Pages."},
  {keys:["method","workflow","step","process","how does","implementation"],answer:"Workflow: load and audit the CSV, clean it with Power Query, model it and write DAX measures in Power BI, build the dashboard, then draft AI summaries from aggregated tables and verify every statement against the dashboard."},
  {keys:["limitation","limitations","not do","clinical","weakness"],answer:"This is an academic prototype, not a deployed hospital information system. It does not connect to PHC records, provide medical advice, diagnose conditions or replace clinical judgement. Its data is synthetic, so it cannot show real PHC patterns."},
  {keys:["future","next","scope","improve"],answer:"Future work could include reviewing the KPI definitions with PHC staff, testing on authorised de-identified data, adding documented refresh steps and improving accessibility."},
  {keys:["sdg","sustainable development"],answer:"The project aligns most directly with SDG 3: Good Health and Well-being, mainly target 3.8 (universal health coverage) and 3.d (early warning and risk management). It also relates to SDG 9 and SDG 10."},
  {keys:["abha","abdm"],answer:"ABHA (Ayushman Bharat Health Account) is a 14-digit digital health ID in India that links a person's health records. It is part of the Ayushman Bharat Digital Mission (ABDM)."},
  {keys:["hmis","dhis2","existing","nhm"],answer:"Existing systems such as DHIS2 and the NHM HMIS portal are built for district, state or national reporting. A single PHC team cannot easily customise them, which is the gap this project explores."},
  {keys:["diagnose","diagnosis","treatment","symptom","disease","medical advice"],answer:"I can't give medical advice, diagnoses or treatment suggestions. This is an academic analytics project. Please consult a qualified healthcare professional for any health concern."},
  {keys:["who made","author","student","creator","spoorthi","mentor","guide"],answer:"This Smart PHC concept was prepared as an academic project by Spoorthi S. Avadhani as part of an AI and technology learning journey, with guidance from Hrishikesh Mahure."},
  {keys:["thank","thanks"],answer:"You're welcome! Ask another question whenever you're ready."},
  {keys:["hello","hi","hey"],answer:"Hello! Ask me about the Smart PHC objective, dataset, dashboard numbers, referrals, follow-ups, tools or project limitations."}
];
const fallback = "I don't have a predefined answer for that yet. Try asking about total visits, referral rate, follow-ups, services, wards, monthly trend, the dataset, Power BI dashboard, AI assistance, SDG, privacy or limitations.";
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
  const q = " " + question.toLowerCase().replace(/[^a-z0-9\s-]/g," ").replace(/\s+/g," ") + " ";
  let best = null, bestScore = 0;
  for (const item of faqItems) {
    let score = 0;
    for (const key of item.keys) {
      const hit = key.length <= 3 ? q.includes(" " + key + " ") : q.includes(key);
      if (hit) score += key.length;
    }
    if (score > bestScore) { bestScore = score; best = item; }
  }
  return best ? best.answer : fallback;
}
function ask(question) {
  const clean = question.trim(); if (!clean) return;
  addMessage(clean, "user"); addMessage(getAnswer(clean), "bot"); input.value = ""; input.focus();
}
form.addEventListener("submit", event => { event.preventDefault(); ask(input.value); });
document.getElementById("suggestions").addEventListener("click", event => {
  if (event.target.matches("button")) ask(event.target.textContent);
});
