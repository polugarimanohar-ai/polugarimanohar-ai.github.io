/* ===== CONFIG: edit this block to update the site ===== */
const CONFIG={
email:"polugarimanohar8@gmail.com",
linkedin:"https://www.linkedin.com/in/polugari-manohar-2995a328b",
github:"https://github.com/polugarimanohar-ai",
photo:"profile.jpg",
resumeUpdated:"December 2026",
resumes:[{label:"AI/ML Engineer",note:"Computer vision, OCR, LLMs and RAG",url:"resume.pdf"},{label:"Generative AI Engineer",note:"LLMs, RAG and AI agents",url:"resume-genai.pdf"},{label:"Python Developer",note:"FastAPI, REST APIs and automation",url:"resume-python.pdf"}],
linkedinPosts:["https://lnkd.in/p/d2ieVq3z", "https://lnkd.in/p/dh_5fn2Z", "https://lnkd.in/p/dKQde2dK", "https://lnkd.in/p/dhrFYMKD", "https://lnkd.in/p/dFjSayNj", "https://lnkd.in/p/dcmVxdfs", "https://lnkd.in/p/d_qnYyT2", "https://lnkd.in/p/dTHK2UVx", "https://lnkd.in/p/dAnigFS2", "https://lnkd.in/p/dEG28sMX", "https://lnkd.in/p/dmtJyR8C", "https://lnkd.in/p/d6Eqh-ZD", "https://lnkd.in/p/dkeqUfQK", "https://lnkd.in/p/dte8S5qR"],
docs:[{"title": "Aventior internship letter", "org": "Aventior Digital \u00b7 1 Jul 2026", "pages": ["aventior-internship-letter-1.jpg"], "file": "aventior-internship-letter.pdf"}, {"title": "Asvix experience certificate", "org": "ASVIX Innovations LLP \u00b7 15 Jun 2026", "pages": ["asvix-experience-certificate-1.jpg", "asvix-experience-certificate-2.jpg"], "file": "asvix-experience-certificate.pdf"}, {"title": "Asvix completion certificate", "org": "ASVIX Innovations LLP \u00b7 15 Jun 2026", "pages": ["asvix-completion-certificate-1.jpg"], "file": "asvix-completion-certificate.pdf"}],
projects:[{"id": "resume", "title": "AI Resume Analyzer", "tier": "Featured", "stack": ["Python", "Streamlit", "n8n", "Groq LLM", "ReportLab"], "summary": "Compares a resume PDF with a job description and returns skill gaps, suggestions, a tailored resume and a PDF report.", "problem": "Job seekers find it hard to see how well a resume fits a job description and which skills are missing.", "solution": "A Streamlit app sends the resume PDF and job description to an n8n workflow. The workflow extracts the text and uses a Groq-hosted LLM to return an estimated match score, matching and missing skills, suggestions and a tailored resume. Prompts forbid inventing facts that are not in the resume.", "flow": ["Streamlit UI", "n8n webhook", "PDF text extraction", "Groq LLM analysis", "Tailored resume", "Dashboard + PDF report"], "feat": ["Resume PDF text extraction", "Job description matching with an AI-estimated score (not an ATS score)", "Matching and missing skills, ATS keywords", "Experience, education and project analysis with suggestions", "Tailored plain-text resume and downloadable PDF report"], "contribution": "Built the Streamlit interface, the n8n workflow, and the prompts and validation that keep results grounded in the uploaded resume.", "limits": ["Runs locally with n8n; there is no public demo yet", "Scanned or image-only PDFs have no extractable text", "Scores can vary slightly between runs"], "repo": "", "demo": ""}, {"id": "voice", "title": "Voice-Based Restaurant Ordering AI Agent", "tier": "Featured", "stack": ["Python", "LangGraph", "Speech-to-text", "Twilio", "SQLite"], "summary": "A voice agent that takes restaurant orders over calls and processes them automatically.", "flow": ["Caller", "Twilio", "Speech-to-text", "LangGraph agent", "SQLite", "Billing + email"], "feat": ["Voice ordering through Twilio", "Speech-to-text processing", "Automated order processing", "Billing and email integration"], "repo": "", "demo": ""}, {"id": "ka", "title": "Agentic Enterprise Knowledge Assistant", "tier": "Featured", "stack": ["LangGraph", "ChromaDB", "FastAPI", "Python", "RAG"], "summary": "A multi-agent RAG assistant that answers questions from enterprise documents with grounded, source-based responses.", "flow": ["Question", "FastAPI endpoint", "Query understanding", "ChromaDB retrieval", "Answer generation", "Grounded answer"], "feat": ["Agents for query understanding, retrieval and answer generation", "Document embeddings stored in ChromaDB", "Exposed through FastAPI endpoints"], "repo": "", "demo": ""}, {"id": "ocr", "title": "Intelligent Document Processing and OCR", "tier": "Featured", "stack": ["Python", "PaddleOCR", "DeepSeek OCR", "TrOCR"], "summary": "Extracts text from documents with several OCR engines and automates downstream information processing.", "flow": ["Document", "PaddleOCR / DeepSeek OCR / TrOCR", "Text extraction", "Information processing"], "feat": ["Document text extraction", "Automated information processing"], "repo": "", "demo": ""}, {"id": "chat", "title": "AI Chatbot Application", "tier": "Project", "stack": ["Python", "LangChain", "LLM integration", "APIs"], "summary": "A conversational AI application using LangChain, LLM integration and API integration.", "repo": "", "demo": ""}, {"id": "cv", "title": "Object Detection and Worker Counting", "tier": "Project", "stack": ["YOLO", "OpenCV", "Python"], "summary": "Object detection and worker counting for camera and video footage using YOLO models and OpenCV frame processing.", "repo": "", "demo": ""}, {"id": "dec", "title": "Optimal Ambulance Positioning", "tier": "Project", "stack": ["Python", "Deep Embedded Clustering", "K-Means", "GMM", "Agglomerative"], "summary": "Identified suitable ambulance positions from location data, comparing DEC with K-Means, GMM and Agglomerative Clustering on 50,000+ records.", "repo": "", "demo": ""}, {"id": "car", "title": "Used Car Price Prediction", "tier": "Project", "stack": ["Python", "Pandas", "NumPy", "Scikit-learn"], "summary": "A Linear Regression model that predicts used car prices, covering data cleaning, feature engineering, training and evaluation.", "repo": "", "demo": ""}]};
const SK={"Programming":["Python","SQL","Java","JavaScript","PHP","C","HTML","CSS"],"AI & Machine Learning":["Machine Learning","Deep Learning","NLP","Computer Vision","OCR","Hugging Face","Scikit-learn","Pandas","NumPy"],"Generative AI":["LLMs","Prompt Engineering","RAG","LangChain","LangGraph","LlamaIndex","OpenAI API","AI Agents"],"Vector Databases":["FAISS","ChromaDB","Pinecone","Qdrant"],"Backend & Development":["FastAPI","Flask","REST APIs","Docker"],"Databases":["MySQL","PostgreSQL","SQLite"],"Automation & Tools":["n8n","Git","GitHub"],"Computer Vision & OCR":["OpenCV","YOLO","PaddleOCR","TrOCR","DeepSeek OCR"],"Cloud":["AWS (fundamentals)","Azure (fundamentals)"]};
CONFIG.projects.unshift({
  id: "documind",
  title: "DocuMind AI — PDF Text Extraction",
  tier: "Featured",
  stack: ["Python", "FastAPI", "Streamlit", "PyMuPDF", "HTTPX", "Pytest"],
  summary: "A PDF processing app that validates uploads, extracts embedded text page by page, flags pages that may need OCR, and exports results.",
  problem: "Reviewing PDFs manually makes it difficult to quickly inspect, organize, and reuse text across pages.",
  solution: "Built a Streamlit frontend and a separate FastAPI service. The API validates PDF uploads and extracts page text with PyMuPDF; the frontend provides a dashboard, session history, and TXT/JSON downloads.",
  flow: ["PDF upload", "Streamlit UI", "FastAPI validation", "PyMuPDF extraction", "Review + export"],
  feat: [
    "Validates file type, size, page count, readability, and password protection",
    "Extracts text per page and flags pages with fewer than 20 characters for OCR",
    "Provides dashboard, session history, and TXT/JSON exports",
    "Includes API and frontend tests with pytest"
  ],
  contribution: "Built the API, Streamlit interface, PDF extraction flow, automated tests, and deployment configuration.",
  limits: [
    "OCR and AI-powered extraction are not implemented yet",
    "Document history is session-only and is not persisted",
    "GitHub Pages hosts the static project site, not the full app"
  ],
  repo: "https://github.com/polugarimanohar-ai/documind-ai",
  site: "https://polugarimanohar-ai.github.io/documind-ai/"
});
/* ===== end CONFIG ===== */
const $=s=>document.querySelector(s),E=(t,h,c)=>{const e=document.createElement(t);if(h!=null)e.innerHTML=h;if(c)e.className=c;return e};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const P=CONFIG,dlg=$("#dlg"),ext=(el,u)=>{el.href=u;el.target="_blank";el.rel="noopener"};
$("#yr").textContent=new Date().getFullYear();
["#nin","#hli","#lip"].forEach(s=>ext($(s),P.linkedin));ext($("#hgh"),P.github);
/* theme + menu + dialog */
try{const t=localStorage.getItem("th");if(t){document.documentElement.dataset.theme=t;$("#th").textContent=t==="dark"?"☀":"☾"}}catch(e){}
$("#th").onclick=()=>{const d=document.documentElement,now=d.dataset.theme||"dark",n=now==="dark"?"light":"dark";d.dataset.theme=n;$("#th").textContent=n==="dark"?"☀":"☾";try{localStorage.setItem("th",n)}catch(e){}};
$("#menu").onclick=()=>{const o=$("#lk").classList.toggle("open");$("#menu").setAttribute("aria-expanded",o)};$("#lk").onclick=()=>$("#lk").classList.remove("open");
$("#cls").onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
const show=h=>{$("#dc").innerHTML=h;dlg.showModal()};
/* photo */
const im=new Image();im.alt="Polugari Manohar";im.onload=()=>{$("#photo").textContent="";$("#photo").append(im)};im.src=P.photo;
/* stats */
$("#stats").innerHTML=[[2,"Internships"],[P.projects.length,"Projects"],["8.69","MCA CGPA"]].map(x=>'<div class="stat"><b>'+x[0]+"</b><span>"+x[1]+"</span></div>").join("");
/* skills */
let cur="All";const tabs=$("#stabs"),sg=$("#sgrid");
function drawSk(){tabs.innerHTML="";["All",...Object.keys(SK)].forEach(k=>{const b=E("button",esc(k),"btn"+(k===cur?" on":""));b.setAttribute("aria-pressed",k===cur);b.onclick=()=>{cur=k;drawSk()};tabs.append(b)});
sg.innerHTML="";Object.entries(SK).filter(([k])=>cur==="All"||k===cur).forEach(([k,v])=>sg.append(E("div","<h3>"+esc(k)+"</h3>"+v.map(s=>'<span class="tag">'+esc(s)+"</span>").join(""),"card")))}drawSk();
/* projects */
const pg=$("#pgrid"),tg=s=>s.map(x=>'<span class="tag">'+esc(x)+"</span>").join(""),li=a=>"<ul>"+a.map(x=>"<li>"+esc(x)+"</li>").join("")+"</ul>";
P.projects.forEach(p=>{const c=E("button",'<span class="badge">'+esc(p.tier)+"</span><h3>"+esc(p.title)+"</h3><p class='dt' style='margin:0 0 8px'>"+esc(p.summary)+"</p><div>"+tg(p.stack)+'</div><p class="dt" style="margin:10px 0 0">View case study →</p>',"card");c.style.cssText="text-align:left;cursor:pointer;font:inherit;color:inherit";c.onclick=()=>openP(p);pg.append(c)});
function openP(p){let h="<h3>"+esc(p.title)+"</h3><p>"+esc(p.summary)+"</p>";
if(p.problem)h+="<h4>Problem</h4><p>"+esc(p.problem)+"</p>";if(p.solution)h+="<h4>Solution</h4><p>"+esc(p.solution)+"</p>";
if(p.flow)h+="<h4>Architecture and workflow</h4><div class='flow'>"+p.flow.map(esc).map(f=>"<span>"+f+"</span>").join("<i>→</i>")+"</div>";
h+="<h4>Technologies</h4>"+tg(p.stack);if(p.feat)h+="<h4>Features</h4>"+li(p.feat);
if(p.contribution)h+="<h4>My contribution</h4><p>"+esc(p.contribution)+"</p>";if(p.limits)h+="<h4>Limitations and next steps</h4>"+li(p.limits);
if(p.repo||p.demo||p.site)h+="<div class='row'>"+(p.repo?'<a class="btn" href="'+esc(p.repo)+'" target="_blank" rel="noopener">GitHub ↗</a>':"")+(p.demo?'<a class="btn" href="'+esc(p.demo)+'" target="_blank" rel="noopener">Live demo ↗</a>':"")+(p.site?'<a class="btn" href="'+esc(p.site)+'" target="_blank" rel="noopener">Project site ↗</a>':"")+"</div>";show(h)}
/* documents */
function openD(d){show("<h3>"+esc(d.title)+"</h3><p class='dt'>"+esc(d.org)+"</p>"+d.pages.map(u=>"<img alt='"+esc(d.title)+"' src='"+esc(u)+"' style='width:100%;border-radius:10px;margin-bottom:10px'>").join("")+(d.file?"<a class='btn' href='"+esc(d.file)+"' target='_blank' rel='noopener'>Open PDF ↗</a>":""))}
P.docs.forEach(d=>{const b=E("button","📄 "+esc(d.title),"btn");b.onclick=()=>openD(d);$("#docs").append(b)});
/* linkedin posts */
P.linkedinPosts.forEach((u,i)=>{const a=E("a",'<span class="tag" style="background:#0a66c2;color:#fff;border:0">in</span><b> LinkedIn post '+String(i+1).padStart(2,"0")+'</b><div class="dt">Open on LinkedIn ↗</div>',"card");ext(a,u);a.setAttribute("aria-label","Open LinkedIn post "+(i+1)+" in a new tab");$("#lgrid").append(a)});
/* resumes */
function resumeList(){const w=E("div","<h3>Download resume</h3><p class='dt'>Updated "+esc(P.resumeUpdated)+". Choose the version closest to the role.</p>");
P.resumes.forEach(r=>{const row=E("div","<div><b>"+esc(r.label)+"</b><div class='dt'>"+esc(r.note)+"</div></div>","dl"),b=E("a","","btn");
const v=E("a","View","btn"),off=()=>{b.textContent="Not available";b.setAttribute("aria-disabled","true")},on=()=>{b.textContent="⬇ Download";b.className="btn p";b.href=r.url;b.setAttribute("download","");ext(v,r.url);row.insertBefore(v,b)};
if(!r.url)off();else if(/^https?:/.test(location.protocol))fetch(r.url,{method:"HEAD"}).then(x=>x.ok?on():off()).catch(off);else on();row.append(b);w.append(row)});return w}
$("#dr").onclick=()=>{show("");$("#dc").append(resumeList())};
/* recruiter quick view */
const qvHTML=()=>"<h3 style='margin-top:0'>Polugari Manohar</h3><p><b>AI/ML Engineer · Generative AI Developer · Agentic AI · RAG & LLM Applications · Python Developer</b></p><h4>Highest qualification</h4><p>MCA, Madanapalle Institute of Technology & Science (JNTUA), 2025, CGPA 8.69</p><h4>Relevant experience</h4><p>AI/ML Intern, Aventior Digital, Pune (Sep 2025 – Jun 2026)<br>Chatbot Developer Intern, ASVIX Innovations LLP, Remote (May – Sep 2025)</p><h4>Main skills</h4><p>Python, LLMs, RAG, LangGraph, LangChain, FastAPI, OCR and computer vision, vector databases, n8n</p><h4>Key projects</h4>"+li(P.projects.filter(p=>p.tier==="Featured").map(p=>p.title))+"<h4>Links</h4><p><a href='"+P.linkedin+"' target='_blank' rel='noopener'>LinkedIn</a> · <a href='"+P.github+"' target='_blank' rel='noopener'>GitHub</a> · <a href='mailto:"+P.email+"'>"+esc(P.email)+"</a></p>";
$("#qv").innerHTML=qvHTML();$("#qv").append(resumeList());
$("#rq").onclick=()=>{show(qvHTML());$("#dc").append(resumeList())};
/* contact */
const cm="mailto:"+P.email+"?subject="+encodeURIComponent("Opportunity for Polugari Manohar");
[["Email",P.email,cm],["LinkedIn","Polugari Manohar",P.linkedin],["GitHub","polugarimanohar-ai",P.github]].forEach(([t,v,u])=>{const a=E("a","<h3>"+t+"</h3><div class='dt'>"+esc(v)+"</div>","card");a.href=u;if(u[0]=="h")ext(a,u);$("#cgrid").append(a)});
$("#cme").href=cm;
/* reveal, progress, active nav, hover glow */
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.08});document.querySelectorAll(".rv").forEach(x=>io.observe(x));
addEventListener("scroll",()=>{const h=document.documentElement;$("#bar").style.width=(h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight)*100)+"%"},{passive:true});
const nl=[...document.querySelectorAll("#lk a")],so=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)nl.forEach(l=>l.classList.toggle("act",l.getAttribute("href")==="#"+x.target.id))}),{rootMargin:"-45% 0px -50% 0px"});document.querySelectorAll("section[id],header[id]").forEach(x=>so.observe(x));
document.addEventListener("pointermove",e=>{const c=e.target.closest&&e.target.closest(".card");if(c){const r=c.getBoundingClientRect();c.style.setProperty("--mx",e.clientX-r.left+"px");c.style.setProperty("--my",e.clientY-r.top+"px")}});
