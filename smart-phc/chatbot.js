const log=document.getElementById("messages"),form=document.getElementById("form"),input=document.getElementById("question"),send=document.getElementById("send"),status=document.getElementById("status");

function bubble(text,cls){const el=document.createElement("div");el.className="bubble "+cls;el.textContent=text;log.appendChild(el);log.scrollTop=log.scrollHeight;}

/* ---------- Built-in knowledge base (works without any backend) ---------- */
const KB=[
{k:["total visit","how many visit","number of visit","footfall","1200","1,200","patients"],a:"The dataset has 1,200 synthetic outpatient visits recorded from 1 January to 31 December 2025."},
{k:["average cost","avg cost","cost","expense","rupee","inr","₹"],a:"The average cost per visit is ₹76.50 and the total cost across all 1,200 visits is ₹91,804.24. Costs are illustrative, not real."},
{k:["referral rate","referred","referral","refer"],a:"151 of 1,200 visits were referred onward, so the referral rate is 12.6%. It is calculated as visits with Referral_Status = Yes divided by total visits. By service it ranges from 9.5% (Maternal & Child Health) to 14.4% (Immunization)."},
{k:["overdue","follow-up","follow up","followup","due"],a:"Follow-up status: 374 completed, 223 due, 154 overdue and 449 not required. So 377 visits (31.4%) have a follow-up due or overdue. Of the 751 visits that needed a follow-up, 20.5% are overdue."},
{k:["service","general opd","opd","fever","immunization","ncd","maternal","health education","top service"],a:"Visits by service: General OPD 424 (35%), Fever/Acute Illness 222, NCD Screening 173, Maternal & Child Health 158, Immunization 132, Health Education 91. General OPD is the largest service."},
{k:["ward","area","village","location","busiest ward"],a:"Visits by area: Ward A 281, Ward B 263, Ward D 243, Ward C 227, Ward E 186. Ward A has the most visits and also the most overdue follow-ups (37)."},
{k:["month","trend","seasonal","monthly","peak","lowest"],a:"Monthly visits in 2025: Jan 90, Feb 115, Mar 89, Apr 96, May 76, Jun 116, Jul 108, Aug 103, Sep 100, Oct 111, Nov 86, Dec 110. June is the highest month and May is the lowest."},
{k:["medicine","drug","antibiotic","antipyretic","analgesic","iron"],a:"Medicine categories: Antipyretic 192, Analgesic 189, Antibiotic 150, Iron/Folic Acid 143, Antihypertensive 105, and 421 visits with no medicine recorded."},
{k:["age","gender","female","male","demograph"],a:"By age group: 18-39 has 617 visits, 40-59 has 199, 6-17 has 169, 0-5 has 110 and 60+ has 105. By gender: 650 female, 533 male and 17 other or not recorded."},
{k:["field","column","data field","variable","dictionary","dataset","data set","synthetic"],a:"The dataset is synthetic with 1,200 rows and 10 fields: Visit_ID, Visit_Date, Age_Group, Gender, Area, Service_Category, Medicine_Category, Referral_Status, Follow_Up_Status and Cost_Incurred_INR. It has no real patient identifiers."},
{k:["problem","why","need","gap","challenge"],a:"PHCs record visits in registers and separate spreadsheets, so monthly reporting is manual, error-prone and hard to filter. Smart PHC turns that data into one interactive dashboard so teams can spot demand, referrals and follow-up backlogs quickly."},
{k:["objective","goal","aim","purpose"],a:"The goal is an end-to-end workflow within four weeks: clean the data in Excel/Power Query, build an interactive Power BI dashboard with DAX KPIs, and use AI to draft plain-language summaries that are verified against the data."},
{k:["dashboard","power bi","dax","kpi","slicer","visual","chart"],a:"The Power BI dashboard has KPI cards (total visits, average cost, referral rate, overdue follow-ups), a monthly trend line, bar charts by service, area, medicine and follow-up status, and slicers for area, service category and gender."},
{k:["tool","excel","power query","chatgpt","copilot","github","python","technology","stack"],a:"Tools used: Microsoft Excel with Power Query for cleaning, Power BI Desktop with DAX for the dashboard, ChatGPT or Copilot for plain-language summaries from aggregated tables, and GitHub for documentation."},
{k:["method","workflow","step","process","how does","how it work","implementation"],a:"Workflow: 1) load and audit the CSV, 2) clean it with Power Query, 3) model it and write DAX measures in Power BI, 4) build the dashboard with slicers, 5) draft AI summaries from aggregated tables and verify every statement against the dashboard."},
{k:["ai ","artificial","verify","verification","human","accurate","hallucinat"],a:"AI is used only to draft plain-language summaries from aggregated tables, never raw patient rows. A human checks every AI statement against the dashboard visuals before it is used. AI is a decision-support helper, not a decision maker."},
{k:["sdg","sustainable","goal 3","un goal"],a:"The project supports SDG 3 (Good Health and Well-being), mainly target 3.8 on universal health coverage and 3.d on early warning and risk management. Secondary links are SDG 9 (innovation) and SDG 10 (reduced inequalities)."},
{k:["abha","abdm"],a:"ABHA (Ayushman Bharat Health Account) is a 14-digit digital health ID in India that links a person's health records. It is part of the Ayushman Bharat Digital Mission (ABDM)."},
{k:["hmis","dhis2","existing","nhm"],a:"Existing systems like DHIS2 and the NHM HMIS portal are built for district, state or national reporting. A single PHC team cannot easily customise them, which is the gap Smart PHC fills with a lightweight, self-run dashboard."},
{k:["privacy","safe","responsible","ethic","dpdp","confidential"],a:"The project uses only synthetic data with no names, phone numbers or ABHA IDs. Only aggregated tables go into AI prompts, and a human verifies the outputs. Any real-data use would need approval and anonymisation first."},
{k:["limit","weakness","drawback"],a:"Limitations: the data is synthetic so it cannot show real PHC patterns, AI summaries can contain errors and need human checking, and the prototype is not a clinical tool or connected to live PHC systems."},
{k:["future","next","scope","improve"],a:"Future work: review KPI definitions with PHC staff, test on authorised de-identified data, add documented refresh steps and improve accessibility."},
{k:["who","author","student","spoorthi","mentor","guide","made"],a:"Smart PHC was created by Spoorthi S Avadhani as part of the AICW fellowship, guided by Hrishikesh Mahure."},
{k:["diagnos","treatment","medical advice","symptom","disease","doctor"],a:"I can't give medical advice, diagnoses or treatment suggestions. This is an academic analytics project. Please consult a qualified healthcare professional for any health concern."},
{k:["hello","hi","hey","good morning","good evening"],a:"Hello! Ask me about the project's purpose, dataset, dashboard numbers, tools, methodology, SDG link or limitations."}
];
const HINT="I don't have an answer for that yet. Try asking about total visits, referral rate, follow-ups, services, wards, monthly trend, the dashboard, tools, methodology, SDG, privacy or limitations.";

function localAnswer(q){
  const t=" "+q.toLowerCase()+" ";let best=null,score=0;
  for(const e of KB){let s=0;for(const w of e.k){if(t.includes(w))s+=w.length;}if(s>score){score=s;best=e;}}
  return best?best.a:HINT;
}

async function ask(value){
  const message=value.trim();if(!message)return;
  bubble(message,"usermsg");input.value="";send.disabled=true;status.textContent="Thinking…";
  try{
    const base=(window.SMART_PHC_CONFIG?.API_BASE_URL||"").replace(/\/+$/,"");
    if(base&&!base.includes("YOUR-BACKEND-URL")){
      try{
        const ctl=new AbortController();const to=setTimeout(()=>ctl.abort(),8000);
        const r=await fetch(base+"/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message}),signal:ctl.signal});
        clearTimeout(to);const data=await r.json();
        if(r.ok&&data.reply){bubble(data.reply,"botmsg");status.textContent="Connected to Smart PHC AI.";return;}
      }catch(_){/* backend unavailable: fall back to built-in answers */}
    }
    bubble(localAnswer(message),"botmsg");
    status.textContent="Answering from the project knowledge base (synthetic data).";
  }finally{send.disabled=false;input.focus();}
}

form.addEventListener("submit",e=>{e.preventDefault();ask(input.value)});
document.querySelectorAll(".prompts button").forEach(b=>b.addEventListener("click",()=>ask(b.textContent)));
document.getElementById("clear").addEventListener("click",()=>{log.innerHTML="";bubble("Hello! I'm the Smart PHC project assistant. What would you like to know?","botmsg");});
