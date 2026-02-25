import { useState, useEffect, useRef, useCallback } from "react";

const ROMAN = ["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX"];
const QUOTES = [
  { text: "There is no greater agony than bearing an untold story inside you.", author: "Maya Angelou" },
  { text: "You can always edit a bad page. You can't edit a blank page.", author: "Jodi Picoult" },
  { text: "The first draft is just you telling yourself the story.", author: "Terry Pratchett" },
  { text: "A writer only begins a book. A reader finishes it.", author: "Samuel Johnson" },
];
const MOODS = ["⚡ Tense","🌫 Melancholy","🔥 Passionate","🌙 Mysterious","☀ Hopeful","❄ Cold"];

const countWords = (html = "") =>
  html.replace(/<[^>]+>/g,"").trim().split(/\s+/).filter(w => w.length > 0).length;

const useWindowSize = () => {
  const [size, setSize] = useState({ w: window.innerWidth, h: window.innerHeight });
  useEffect(() => {
    const fn = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return size;
};

/* ══════════════════════════════════════════
   LOGIN SCREEN
══════════════════════════════════════════ */
function LoginScreen({ onLogin }) {
  const [tab, setTab] = useState("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { w } = useWindowSize();
  const isMobile = w < 768;
  const quoteIdx = useRef(Math.floor(Math.random() * QUOTES.length)).current;
  const q = QUOTES[quoteIdx];

  const validate = () => {
    const e = {};
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Please enter a valid email.";
    if (!pass || pass.length < 8) e.pass = "Password must be at least 8 characters.";
    if (tab === "signup") {
      if (!name.trim()) e.name = "Please enter your name.";
      if (confirm !== pass) e.confirm = "Passwords do not match.";
    }
    return e;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setLoading(true);
    const displayName = name.trim() || email.split("@")[0];
    setTimeout(() => onLogin(displayName), 600);
  };

  const inp = (err) => ({
    width:"100%", background:"transparent", border:"none",
    borderBottom: err ? "1.5px solid #7a1c1c" : "1.5px solid rgba(139,111,71,0.4)",
    padding:"0.5rem 0.2rem", fontFamily:"'Lora',serif", fontSize:"0.95rem",
    color:"#110e08", outline:"none", caretColor:"#7a1c1c",
  });

  const FormBody = () => (
    <form onSubmit={handleSubmit} noValidate style={{ width:"100%" }}>
      {tab === "signup" && (
        <div style={{ marginBottom:"1.2rem" }}>
          <label style={{ display:"block", fontFamily:"'JetBrains Mono',monospace", fontSize:"0.58rem", textTransform:"uppercase", letterSpacing:"0.2em", color:"#7a5f3a", marginBottom:"0.4rem" }}>YOUR NAME</label>
          <input style={inp(errors.name)} type="text" placeholder="As it will appear on your book…" value={name} onChange={e=>{setName(e.target.value);setErrors(p=>({...p,name:""}))} } />
          {errors.name && <p style={{ color:"#7a1c1c", fontSize:"0.68rem", marginTop:"0.25rem", fontStyle:"italic" }}>{errors.name}</p>}
        </div>
      )}
      <div style={{ marginBottom:"1.2rem" }}>
        <label style={{ display:"block", fontFamily:"'JetBrains Mono',monospace", fontSize:"0.58rem", textTransform:"uppercase", letterSpacing:"0.2em", color:"#7a5f3a", marginBottom:"0.4rem" }}>EMAIL ADDRESS</label>
        <input style={inp(errors.email)} type="email" placeholder="your@email.com" value={email} onChange={e=>{setEmail(e.target.value);setErrors(p=>({...p,email:""}))}} />
        {errors.email && <p style={{ color:"#7a1c1c", fontSize:"0.68rem", marginTop:"0.25rem", fontStyle:"italic" }}>{errors.email}</p>}
      </div>
      <div style={{ marginBottom:"1.2rem" }}>
        <label style={{ display:"block", fontFamily:"'JetBrains Mono',monospace", fontSize:"0.58rem", textTransform:"uppercase", letterSpacing:"0.2em", color:"#7a5f3a", marginBottom:"0.4rem" }}>PASSWORD</label>
        <div style={{ position:"relative" }}>
          <input style={{...inp(errors.pass), paddingRight:"3rem"}} type={showPass?"text":"password"} placeholder="At least 8 characters…" value={pass} onChange={e=>{setPass(e.target.value);setErrors(p=>({...p,pass:""}))}} />
          <button type="button" onClick={()=>setShowPass(v=>!v)} style={{ position:"absolute", right:0, top:"50%", transform:"translateY(-50%)", background:"none", border:"none", cursor:"pointer", fontFamily:"'JetBrains Mono',monospace", fontSize:"0.58rem", color:"#b89a6e", letterSpacing:"0.1em", textTransform:"uppercase" }}>{showPass?"hide":"show"}</button>
        </div>
        {errors.pass && <p style={{ color:"#7a1c1c", fontSize:"0.68rem", marginTop:"0.25rem", fontStyle:"italic" }}>{errors.pass}</p>}
      </div>
      {tab === "signup" && (
        <div style={{ marginBottom:"1.2rem" }}>
          <label style={{ display:"block", fontFamily:"'JetBrains Mono',monospace", fontSize:"0.58rem", textTransform:"uppercase", letterSpacing:"0.2em", color:"#7a5f3a", marginBottom:"0.4rem" }}>CONFIRM PASSWORD</label>
          <input style={inp(errors.confirm)} type="password" placeholder="Repeat your password…" value={confirm} onChange={e=>{setConfirm(e.target.value);setErrors(p=>({...p,confirm:""}))}} />
          {errors.confirm && <p style={{ color:"#7a1c1c", fontSize:"0.68rem", marginTop:"0.25rem", fontStyle:"italic" }}>{errors.confirm}</p>}
        </div>
      )}
      {tab === "signin" && <div style={{ textAlign:"right", marginBottom:"0.5rem" }}><span style={{ fontFamily:"'Lora',serif", fontSize:"0.75rem", fontStyle:"italic", color:"#b89a6e", cursor:"pointer" }}>Forgot your password?</span></div>}
      <button type="submit" style={{ width:"100%", marginTop:"1.5rem", padding:"0.85rem", background:"#110e08", color:"#c9963a", border:"none", cursor:"pointer", fontFamily:"'Playfair Display',serif", fontSize:"0.95rem", fontStyle:"italic", letterSpacing:"0.06em", borderRadius:"2px" }}>
        {loading ? "One moment…" : tab === "signup" ? "Create my account" : "Open my journal"}
      </button>
      <div style={{ display:"flex", alignItems:"center", gap:"1rem", margin:"1.5rem 0" }}>
        <div style={{ flex:1, height:1, background:"rgba(139,111,71,0.2)" }}/><span style={{ fontFamily:"'Lora',serif", fontSize:"0.7rem", fontStyle:"italic", color:"#b89a6e", whiteSpace:"nowrap" }}>or continue with</span><div style={{ flex:1, height:1, background:"rgba(139,111,71,0.2)" }}/>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"0.75rem" }}>
        {["Google","Apple"].map(p => (
          <button key={p} type="button" onClick={()=>{setLoading(true);setTimeout(()=>onLogin(p+" User"),600)}} style={{ padding:"0.6rem", background:"transparent", border:"1px solid rgba(139,111,71,0.25)", cursor:"pointer", fontFamily:"'Lora',serif", fontSize:"0.78rem", fontStyle:"italic", color:"#7a5f3a", borderRadius:"2px" }}>{p==="Google"?"G":"⌘"} {p}</button>
        ))}
      </div>
    </form>
  );

  if (isMobile) return (
    <div style={{ width:"100%", height:"100%", background:"#faf7f0", overflowY:"auto", display:"flex", flexDirection:"column" }}>
      <div style={{ background:"#110e08", padding:"2rem 1.5rem 1.5rem", textAlign:"center", borderBottom:"3px solid #c9963a", flexShrink:0 }}>
        <div style={{ fontFamily:"'Playfair Display',serif", fontSize:"2.2rem", fontStyle:"italic", color:"#c9963a" }}>Folio</div>
        <div style={{ fontFamily:"'Lora',serif", fontSize:"0.82rem", fontStyle:"italic", color:"rgba(250,247,240,0.45)", marginTop:"0.3rem" }}>Where stories find their form.</div>
      </div>
      <div style={{ padding:"2rem 1.5rem", maxWidth:440, margin:"0 auto", width:"100%", flex:1 }}>
        <div style={{ display:"flex", marginBottom:"2rem", borderBottom:"2px solid rgba(139,111,71,0.2)" }}>
          {["signin","signup"].map(t => (
            <button key={t} onClick={()=>{setTab(t);setErrors({})}} style={{ fontFamily:"'Lora',serif", fontSize:"0.88rem", fontStyle:"italic", background:"none", border:"none", borderBottom: tab===t ? "2px solid #c9963a" : "2px solid transparent", marginBottom:-2, padding:"0.5rem 1.2rem 0.75rem", cursor:"pointer", color: tab===t ? "#110e08" : "#b89a6e" }}>{t==="signin"?"Sign In":"Create Account"}</button>
          ))}
        </div>
        <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:"1.6rem", fontStyle:"italic", color:"#110e08", marginBottom:"0.35rem" }}>{tab==="signup"?"Start your story.":"Welcome back."}</h1>
        <p style={{ fontFamily:"'Lora',serif", fontSize:"0.8rem", color:"#b89a6e", fontStyle:"italic", marginBottom:"1.75rem" }}>{tab==="signup"?"Create your free Folio account.":"Continue writing your story."}</p>
        <FormBody />
      </div>
    </div>
  );

  return (
    <div style={{ width:"100%", height:"100%", display:"grid", gridTemplateColumns:"1fr 1fr" }}>
      {/* Left Panel */}
      <div style={{ position:"relative", overflow:"hidden", display:"flex", flexDirection:"column", justifyContent:"flex-end", padding:"3rem" }}>
        <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse 80% 60% at 30% 40%, #2a1f0e, transparent 70%), radial-gradient(ellipse 60% 80% at 70% 70%, #1a1008, transparent 60%), #0d0a05" }}/>
        <div style={{ position:"absolute", inset:0, backgroundImage:"repeating-linear-gradient(0deg,transparent,transparent 30px,rgba(201,150,58,0.05) 30px,rgba(201,150,58,0.05) 31px)" }}/>
        <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", fontFamily:"'Playfair Display',serif", fontSize:"32vw", fontStyle:"italic", fontWeight:700, color:"transparent", WebkitTextStroke:"1px rgba(201,150,58,0.06)", userSelect:"none", lineHeight:1, whiteSpace:"nowrap", zIndex:1 }}>F</div>
        <div style={{ position:"absolute", top:"46%", left:"50%", transform:"translate(-50%,-50%)", textAlign:"center", zIndex:2, width:"80%" }}>
          <span style={{ fontFamily:"'Playfair Display',serif", fontSize:"4.5rem", color:"#c9963a", opacity:0.3, lineHeight:0, display:"block", marginBottom:"1rem" }}>"</span>
          <p style={{ fontFamily:"'Playfair Display',serif", fontStyle:"italic", fontSize:"1.15rem", color:"#faf7f0", lineHeight:1.7, opacity:0.75 }}>{q.text}</p>
          <p style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:"0.62rem", letterSpacing:"0.2em", color:"#c9963a", opacity:0.6, marginTop:"1rem", textTransform:"uppercase" }}>— {q.author}</p>
        </div>
        <div style={{ position:"relative", zIndex:3 }}>
          <div style={{ width:48, height:2, background:"linear-gradient(to right,#c9963a,transparent)", margin:"1rem 0" }}/>
          <div style={{ fontFamily:"'Playfair Display',serif", fontSize:"2.4rem", fontStyle:"italic", color:"#c9963a" }}>Folio</div>
          <div style={{ fontFamily:"'Lora',serif", fontSize:"0.82rem", fontStyle:"italic", color:"rgba(250,247,240,0.4)", marginTop:"0.3rem" }}>Where stories find their form.</div>
        </div>
      </div>
      {/* Right Panel */}
      <div style={{ background:"#faf7f0", display:"flex", alignItems:"center", justifyContent:"center", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, backgroundImage:"repeating-linear-gradient(0deg,transparent,transparent 28px,rgba(139,111,71,0.06) 28px,rgba(139,111,71,0.06) 29px)", pointerEvents:"none" }}/>
        <div style={{ position:"absolute", top:0, left:72, bottom:0, width:1, background:"rgba(200,160,100,0.2)", pointerEvents:"none" }}/>
        <div style={{ position:"relative", zIndex:1, width:"100%", maxWidth:380, padding:"2rem" }}>
          <div style={{ display:"flex", marginBottom:"2.5rem", borderBottom:"2px solid rgba(139,111,71,0.2)" }}>
            {["signin","signup"].map(t => (
              <button key={t} onClick={()=>{setTab(t);setErrors({})}} style={{ fontFamily:"'Lora',serif", fontSize:"0.88rem", fontStyle:"italic", background:"none", border:"none", borderBottom: tab===t ? "2px solid #c9963a" : "2px solid transparent", marginBottom:-2, padding:"0.5rem 1.2rem 0.75rem", cursor:"pointer", color: tab===t ? "#110e08" : "#b89a6e" }}>{t==="signin"?"Sign In":"Create Account"}</button>
            ))}
          </div>
          <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:"1.7rem", fontStyle:"italic", color:"#110e08", marginBottom:"0.4rem" }}>{tab==="signup"?"Start your story.":"Welcome back."}</h1>
          <p style={{ fontFamily:"'Lora',serif", fontSize:"0.8rem", color:"#b89a6e", fontStyle:"italic", marginBottom:"2rem" }}>{tab==="signup"?"Create your free Folio account.":"Continue writing your story."}</p>
          <FormBody />
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   APP SCREEN
══════════════════════════════════════════ */
function AppScreen({ user, onSignOut }) {
  const { w } = useWindowSize();
  const isMobile = w < 900;
  const isSmall = w < 600;
  const [chapters, setChapters] = useState([
    {id:1,title:"The Morning Light",content:"",notes:"",wordCount:0},
    {id:2,title:"Strangers",content:"",notes:"",wordCount:0},
    {id:3,title:"What Was Left",content:"",notes:"",wordCount:0},
  ]);
  const [activeId, setActiveId] = useState(1);
  const [bookTitle, setBookTitle] = useState("The Amber Hours");
  const [bookAuthor, setBookAuthor] = useState(`by ${user.charAt(0).toUpperCase()+user.slice(1)}`);
  const [characters, setCharacters] = useState(["Elara","Dorian","The Stranger"]);
  const [dailyGoal, setDailyGoal] = useState(500);
  const [focusMode, setFocusMode] = useState(false);
  const [saved, setSaved] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mood, setMood] = useState("");
  const [newChar, setNewChar] = useState("");
  const [notes, setNotes] = useState("");
  const [pdfLoading, setPdfLoading] = useState(false);
  const editorRef = useRef(null);
  const saveTimer = useRef(null);

  const activeChapter = chapters.find(c => c.id === activeId);
  const chapterWC = activeChapter ? countWords(activeChapter.content) : 0;
  const totalWC = chapters.reduce((s,c) => s+(c.wordCount||0), 0);
  const activeIdx = chapters.findIndex(c => c.id === activeId);

  useEffect(() => {
    if (editorRef.current && activeChapter) {
      editorRef.current.innerHTML = activeChapter.content || "";
    }
  }, [activeId]);

  useEffect(() => {
    if (activeChapter) setNotes(activeChapter.notes || "");
  }, [activeId]);

  useEffect(() => {
    const fn = (e) => {
      if ((e.ctrlKey||e.metaKey) && e.key==="s") { e.preventDefault(); doSave(); }
      if (e.key==="Escape" && focusMode) setFocusMode(false);
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [focusMode, chapters]);

  const syncContent = useCallback(() => {
    if (!editorRef.current) return;
    const content = editorRef.current.innerHTML;
    const wc = countWords(content);
    setChapters(prev => prev.map(c => c.id===activeId ? {...c,content,wordCount:wc} : c));
  }, [activeId]);

  const doSave = () => {
    syncContent();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleEditorInput = () => {
    syncContent();
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(doSave, 2000);
  };

  const switchChapter = (id) => {
    syncContent();
    setActiveId(id);
    setDrawerOpen(false);
  };

  const addChapter = () => {
    syncContent();
    const id = Date.now();
    setChapters(prev => [...prev, {id,title:"New Chapter",content:"",notes:"",wordCount:0}]);
    setActiveId(id);
    setDrawerOpen(false);
    setTimeout(() => document.getElementById("chTitleInput")?.focus(), 100);
  };

  const fmt = (cmd, val) => { document.execCommand(cmd, false, val||null); editorRef.current?.focus(); };

  const buildPrintHTML = (chaptersData, bTitle, bAuthor, totalWords) => {
    const chaptersHTML = chaptersData
      .filter(ch => ch.content && ch.content.replace(/<[^>]+>/g,"").trim().length > 0)
      .map((ch, i) => {
        let body = ch.content || "";
        if (body && !/<(p|h[1-6]|blockquote|ul|ol|div)/i.test(body)) body = `<p>${body}</p>`;
        const wc = countWords(body);
        return `<div class="chapter">
          <div class="chapter-label">Chapter ${ROMAN[i]||i+1}</div>
          <h2 class="chapter-title">${ch.title||"Untitled"}</h2>
          <div class="chapter-rule"><span></span></div>
          <div class="chapter-body">${body}</div>
          <div class="chapter-wc">${wc.toLocaleString()} words</div>
        </div>`;
      }).join("\n");

    return `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${bTitle}</title>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,700&family=Lora:ital,wght@0,400;1,400&family=JetBrains+Mono:wght@400&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
@page{size:A4;margin:0}
body{font-family:'Lora',Georgia,serif;background:#faf7f0;color:#110e08}
.cover{width:100%;min-height:100vh;background:#110e08;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:4rem 3rem;position:relative;page-break-after:always;break-after:page}
.cover-bg{position:absolute;inset:0;background:radial-gradient(ellipse 80% 60% at 30% 40%,#2a1f0e,transparent 70%),radial-gradient(ellipse 60% 80% at 70% 70%,#1a1008,transparent 60%)}
.cover-inner{position:relative;z-index:2}
.cover-label{font-family:'JetBrains Mono',monospace;font-size:9pt;letter-spacing:0.35em;text-transform:uppercase;color:rgba(201,150,58,0.6);margin-bottom:2rem}
.cover-divider{width:60px;height:1px;background:linear-gradient(to right,transparent,#c9963a,transparent);margin:1.5rem auto}
.cover-title{font-family:'Playfair Display',serif;font-size:40pt;font-style:italic;color:#faf7f0;line-height:1.15}
.cover-author{font-family:'Lora',serif;font-size:14pt;font-style:italic;color:#b89a6e;margin-top:1.2rem}
.cover-stats{font-family:'JetBrains Mono',monospace;font-size:8pt;letter-spacing:0.2em;color:rgba(201,150,58,0.45);margin-top:2.5rem;text-transform:uppercase}
.toc-page{padding:25mm 25mm 20mm;page-break-after:always;break-after:page}
.toc-heading{font-family:'JetBrains Mono',monospace;font-size:8pt;letter-spacing:0.3em;text-transform:uppercase;color:#b89a6e;margin-bottom:2rem;padding-bottom:0.75rem;border-bottom:1px solid rgba(139,111,71,0.25)}
.toc-item{display:flex;align-items:baseline;padding:0.65rem 0;border-bottom:1px dotted rgba(139,111,71,0.2);gap:1rem}
.toc-num{font-family:'JetBrains Mono',monospace;font-size:8pt;color:#b89a6e;min-width:34px}
.toc-title{font-family:'Playfair Display',serif;font-style:italic;font-size:13pt;color:#110e08;flex:1}
.toc-wc{font-family:'JetBrains Mono',monospace;font-size:7.5pt;color:#b89a6e}
.chapter{padding:22mm 25mm 20mm;page-break-before:always;break-before:page}
.chapter-label{font-family:'JetBrains Mono',monospace;font-size:8pt;text-transform:uppercase;letter-spacing:0.3em;color:#b89a6e;margin-bottom:0.6rem}
.chapter-title{font-family:'Playfair Display',serif;font-size:28pt;font-style:italic;font-weight:400;color:#110e08;line-height:1.2}
.chapter-rule span{display:block;width:50px;height:2px;background:linear-gradient(to right,#7a1c1c,transparent);margin:1rem 0 1.75rem}
.chapter-body{font-size:11pt;line-height:1.9;color:#110e08}
.chapter-body p{margin-bottom:1em;text-align:justify}
.chapter-body p:first-of-type::first-letter{font-family:'Playfair Display',serif;font-size:4.2em;float:left;line-height:0.78;margin:0.08em 0.1em 0 0;color:#7a1c1c;font-weight:700}
.chapter-body h3{font-family:'Playfair Display',serif;font-size:14pt;font-style:italic;font-weight:400;color:#7a5f3a;margin:1.5rem 0 0.5rem}
.chapter-body blockquote{border-left:3px solid #b89a6e;margin:1rem 0;padding:0.5rem 1rem;color:#7a5f3a;font-style:italic}
.chapter-body b,.chapter-body strong{font-weight:700}
.chapter-body em,.chapter-body i{font-style:italic}
.chapter-body u{text-decoration:underline}
.chapter-wc{font-family:'JetBrains Mono',monospace;font-size:7pt;color:#b89a6e;text-align:right;margin-top:1.5rem;opacity:0.6;text-transform:uppercase;letter-spacing:0.15em}
@media print{
  body{-webkit-print-color-adjust:exact;print-color-adjust:exact}
  .cover{page-break-after:always}
  .toc-page{page-break-after:always}
  .chapter{page-break-before:always}
}
</style></head><body>
<div class="cover"><div class="cover-bg"></div>
<div class="cover-inner">
<div class="cover-label">A Folio Original</div>
<div class="cover-divider"></div>
<div class="cover-title">${bTitle}</div>
<div class="cover-author">${bAuthor}</div>
<div class="cover-divider"></div>
<div class="cover-stats">${chaptersData.length} chapter${chaptersData.length!==1?"s":""} &nbsp;·&nbsp; ${totalWords.toLocaleString()} words</div>
</div></div>
<div class="toc-page">
<div class="toc-heading">Contents</div>
${chaptersData.map((ch,i)=>`<div class="toc-item"><span class="toc-num">${ROMAN[i]||i+1}</span><span class="toc-title">${ch.title||"Untitled"}</span><span class="toc-wc">${(ch.wordCount||0).toLocaleString()} words</span></div>`).join("")}
</div>
${chaptersHTML}
</body></html>`;
  };

  const downloadPDF = () => {
    syncContent();
    const totalWords = chapters.reduce((s,c)=>s+(c.wordCount||0),0);
    const printHTML = buildPrintHTML(chapters, bookTitle, bookAuthor, totalWords);
    const blob = new Blob([printHTML], { type:"text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    // On mobile: open in new tab, user presses share → Print → Save as PDF
    // On desktop: same but auto-triggers print dialog
    const w = window.open(url, "_blank");
    if (w) {
      w.addEventListener("load", () => {
        setTimeout(() => { w.focus(); w.print(); }, 900);
      });
      // Fallback for mobile browsers that don't fire load on blob URLs
      setTimeout(() => { try { w.focus(); w.print(); } catch(e){} }, 1800);
    }
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  };

  const exportBook = () => {
    syncContent();
    const totalWords = chapters.reduce((s,c)=>s+(c.wordCount||0),0);
    const chaptersHTML = chapters
      .filter(ch => ch.content && ch.content.replace(/<[^>]+>/g,"").trim().length > 0)
      .map((ch, i) => {
        let body = ch.content || "";
        if (body && !/<(p|h[1-6]|blockquote|ul|ol|div)/i.test(body)) body = `<p>${body}</p>`;
        const wc = countWords(body);
        return `
        <section class="chapter">
          <div class="chapter-label">Chapter ${ROMAN[i] || i+1}</div>
          <h2 class="chapter-title">${ch.title || "Untitled"}</h2>
          <div class="chapter-rule"><span></span></div>
          <div class="chapter-body">${body}</div>
          <div class="chapter-wc">${wc.toLocaleString()} words</div>
        </section>`;
      }).join('\n<div class="page-break"></div>\n');

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${bookTitle}</title>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,700&family=Lora:ital,wght@0,400;1,400&family=JetBrains+Mono:wght@400&display=swap" rel="stylesheet">
  <style>
    *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

    :root {
      --ink: #110e08;
      --parchment: #faf7f0;
      --cream: #f3ede0;
      --sepia: #7a5f3a;
      --sepia-light: #b89a6e;
      --gold: #c9963a;
      --red: #7a1c1c;
    }

    html { background: var(--cream); }

    body {
      font-family: 'Lora', Georgia, serif;
      background: var(--cream);
      color: var(--ink);
      min-height: 100vh;
    }

    /* ── Cover page ── */
    .cover {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: var(--ink);
      position: relative;
      overflow: hidden;
      padding: 4rem 2rem;
    }

    .cover::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(ellipse 80% 60% at 30% 40%, #2a1f0e, transparent 70%),
                  radial-gradient(ellipse 60% 80% at 70% 70%, #1a1008, transparent 60%);
    }

    .cover::after {
      content: '';
      position: absolute;
      inset: 0;
      background-image: repeating-linear-gradient(
        0deg, transparent, transparent 30px,
        rgba(201,150,58,0.04) 30px, rgba(201,150,58,0.04) 31px
      );
    }

    .cover-deco {
      position: absolute;
      top: 50%; left: 50%;
      transform: translate(-50%, -50%);
      font-family: 'Playfair Display', serif;
      font-size: min(40vw, 420px);
      font-style: italic;
      font-weight: 700;
      color: transparent;
      -webkit-text-stroke: 1px rgba(201,150,58,0.07);
      user-select: none;
      line-height: 1;
      white-space: nowrap;
      z-index: 1;
    }

    .cover-inner {
      position: relative;
      z-index: 2;
      text-align: center;
      max-width: 600px;
    }

    .cover-label {
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.65rem;
      letter-spacing: 0.35em;
      text-transform: uppercase;
      color: rgba(201,150,58,0.6);
      margin-bottom: 2.5rem;
    }

    .cover-divider {
      width: 60px;
      height: 1px;
      background: linear-gradient(to right, transparent, var(--gold), transparent);
      margin: 2rem auto;
    }

    .cover-title {
      font-family: 'Playfair Display', serif;
      font-size: clamp(2.5rem, 6vw, 4.5rem);
      font-style: italic;
      color: var(--parchment);
      line-height: 1.15;
      letter-spacing: 0.02em;
      margin-bottom: 0.5rem;
    }

    .cover-author {
      font-family: 'Lora', serif;
      font-size: 1.05rem;
      font-style: italic;
      color: var(--sepia-light);
      margin-top: 1.5rem;
    }

    .cover-stats {
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.62rem;
      letter-spacing: 0.2em;
      color: rgba(201,150,58,0.45);
      margin-top: 3rem;
      text-transform: uppercase;
    }

    /* ── Table of Contents ── */
    .toc-page {
      max-width: 720px;
      margin: 0 auto;
      padding: 5rem 2rem 4rem;
      border-bottom: 1px solid rgba(139,111,71,0.15);
    }

    .toc-heading {
      font-family: 'Playfair Display', serif;
      font-size: 0.72rem;
      letter-spacing: 0.3em;
      text-transform: uppercase;
      color: var(--sepia-light);
      margin-bottom: 2.5rem;
    }

    .toc-item {
      display: flex;
      align-items: baseline;
      padding: 0.6rem 0;
      border-bottom: 1px dotted rgba(139,111,71,0.2);
      gap: 1rem;
    }

    .toc-num {
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.65rem;
      color: var(--sepia-light);
      min-width: 36px;
      letter-spacing: 0.1em;
    }

    .toc-title {
      font-family: 'Playfair Display', serif;
      font-style: italic;
      font-size: 1.05rem;
      color: var(--ink);
      flex: 1;
    }

    .toc-wc {
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.58rem;
      color: var(--sepia-light);
    }

    /* ── Chapters ── */
    .chapter {
      max-width: 720px;
      margin: 0 auto;
      padding: 5rem 2rem 5rem;
    }

    .chapter-label {
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.62rem;
      text-transform: uppercase;
      letter-spacing: 0.3em;
      color: var(--sepia-light);
      margin-bottom: 0.75rem;
    }

    .chapter-title {
      font-family: 'Playfair Display', serif;
      font-size: clamp(1.8rem, 4vw, 2.6rem);
      font-style: italic;
      font-weight: 400;
      color: var(--ink);
      line-height: 1.2;
      margin-bottom: 0.5rem;
    }

    .chapter-rule {
      display: flex;
      align-items: center;
      margin: 1.5rem 0 2.5rem;
    }

    .chapter-rule span {
      display: block;
      width: 60px;
      height: 2px;
      background: linear-gradient(to right, var(--red), transparent);
    }

    /* ── Body text ── */
    .chapter-body {
      font-size: 1.05rem;
      line-height: 1.95;
      color: var(--ink);
    }

    .chapter-body p {
      margin-bottom: 1.2em;
      text-align: justify;
      text-indent: 0;
    }

    /* Drop cap on FIRST paragraph only */
    .chapter-body p:first-of-type::first-letter {
      font-family: 'Playfair Display', serif;
      font-size: 4em;
      float: left;
      line-height: 0.78;
      margin: 0.08em 0.1em 0 0;
      color: var(--red);
      font-weight: 700;
    }

    .chapter-body h3 {
      font-family: 'Playfair Display', serif;
      font-size: 1.2rem;
      font-style: italic;
      font-weight: 400;
      color: var(--sepia);
      margin: 2rem 0 0.75rem;
    }

    .chapter-body blockquote {
      border-left: 3px solid var(--sepia-light);
      margin: 1.5rem 0 1.5rem 1rem;
      padding: 0.6rem 1.25rem;
      color: var(--sepia);
      font-style: italic;
      font-size: 1rem;
    }

    .chapter-body b, .chapter-body strong {
      font-weight: 600;
      color: var(--ink);
    }

    .chapter-body em, .chapter-body i {
      font-style: italic;
    }

    .chapter-body u { text-decoration: underline; text-decoration-color: var(--sepia-light); }

    .chapter-wc {
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.58rem;
      color: var(--sepia-light);
      letter-spacing: 0.15em;
      margin-top: 3rem;
      text-align: right;
      text-transform: uppercase;
      opacity: 0.6;
    }

    .page-break {
      border: none;
      border-top: 1px solid rgba(139,111,71,0.12);
      max-width: 720px;
      margin: 0 auto;
    }

    /* ── Footer ── */
    .book-footer {
      text-align: center;
      padding: 3rem 2rem;
      background: var(--ink);
      font-family: 'Playfair Display', serif;
      font-style: italic;
      font-size: 1.5rem;
      color: var(--gold);
      letter-spacing: 0.05em;
    }

    @media print {
      .cover { page-break-after: always; }
      .toc-page { page-break-after: always; }
      .chapter { page-break-before: always; }
    }

    @media (max-width: 600px) {
      .cover-title { font-size: 2.2rem; }
      .chapter { padding: 3rem 1.25rem; }
      .toc-page { padding: 3rem 1.25rem; }
    }
  </style>
</head>
<body>

  <!-- Cover -->
  <div class="cover">
    <div class="cover-deco">F</div>
    <div class="cover-inner">
      <div class="cover-label">A Folio Original</div>
      <div class="cover-divider"></div>
      <h1 class="cover-title">${bookTitle}</h1>
      <div class="cover-author">${bookAuthor}</div>
      <div class="cover-divider"></div>
      <div class="cover-stats">${chapters.length} chapter${chapters.length!==1?"s":""} &nbsp;·&nbsp; ${totalWords.toLocaleString()} words</div>
    </div>
  </div>

  <!-- Table of Contents -->
  <div class="toc-page">
    <div class="toc-heading">Contents</div>
    ${chapters.map((ch,i) => `
    <div class="toc-item">
      <span class="toc-num">${ROMAN[i]||i+1}</span>
      <span class="toc-title">${ch.title||"Untitled"}</span>
      <span class="toc-wc">${(ch.wordCount||0).toLocaleString()} words</span>
    </div>`).join("")}
  </div>

  <!-- Chapters -->
  ${chaptersHTML}

  <!-- Footer -->
  <div class="book-footer">Folio</div>

</body>
</html>`;

    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = Object.assign(document.createElement("a"), {
      href: url,
      download: `${bookTitle.replace(/\s+/g,"_")}.html`
    });
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const hour = new Date().getHours();
  const greet = hour<12?"Good morning":hour<18?"Good afternoon":"Good evening";
  const pct = Math.min(chapterWC/dailyGoal,1);
  const ringOffset = 220 - 220*pct;

  const SidebarContent = () => (
    <div style={{ display:"flex", flexDirection:"column", height:"100%", background:"#110e08" }}>
      <div style={{ padding:"1rem", borderBottom:"1px solid #2a1e0e" }}>
        <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:"0.58rem", textTransform:"uppercase", letterSpacing:"0.2em", color:"#b89a6e", marginBottom:"0.55rem" }}>Your Book</div>
        <input style={{ background:"transparent", border:"none", borderBottom:"1px solid #7a5f3a", color:"#c9963a", fontFamily:"'Playfair Display',serif", fontSize:"1rem", fontStyle:"italic", width:"100%", padding:"0.18rem 0", outline:"none" }} placeholder="Untitled Novel" value={bookTitle} onChange={e=>setBookTitle(e.target.value)}/>
        <input style={{ background:"transparent", border:"none", color:"#b89a6e", fontFamily:"'Lora',serif", fontSize:"0.8rem", fontStyle:"italic", width:"100%", padding:"0.18rem 0", outline:"none", marginTop:"0.35rem" }} placeholder="by Author Name" value={bookAuthor} onChange={e=>setBookAuthor(e.target.value)}/>
      </div>
      <div style={{ padding:"0.75rem 1rem 0.4rem", borderBottom:"1px solid #2a1e0e" }}>
        <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:"0.58rem", textTransform:"uppercase", letterSpacing:"0.2em", color:"#b89a6e" }}>Chapters</div>
      </div>
      <div style={{ flex:1, overflowY:"auto" }}>
        {chapters.map((ch,i) => (
          <div key={ch.id} onClick={()=>switchChapter(ch.id)} style={{ display:"flex", alignItems:"center", padding:"0.52rem 1rem", cursor:"pointer", borderLeft: ch.id===activeId ? "3px solid #c9963a" : "3px solid transparent", background: ch.id===activeId ? "rgba(201,150,58,0.11)" : "transparent", gap:"0.5rem" }}>
            <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:"0.58rem", color:"#b89a6e", minWidth:22 }}>{ROMAN[i]||i+1}</span>
            <span style={{ fontSize:"0.8rem", color: ch.id===activeId ? "#c9963a" : "#faf7f0", flex:1, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{ch.title||"Untitled"}</span>
            <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:"0.55rem", color:"#4a3520" }}>{ch.wordCount||0}</span>
          </div>
        ))}
      </div>
      <button onClick={addChapter} style={{ margin:"0.4rem 1rem", background:"transparent", border:"1px dashed #3a2810", color:"#b89a6e", fontFamily:"'Lora',serif", fontSize:"0.76rem", fontStyle:"italic", padding:"0.42rem", cursor:"pointer", borderRadius:2, transition:"all 0.2s" }}>+ add chapter</button>
      <div style={{ padding:"0.7rem 1rem", borderTop:"1px solid #2a1e0e", display:"grid", gridTemplateColumns:"1fr 1fr", gap:"0.5rem" }}>
        <div style={{ textAlign:"center" }}><span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:"0.95rem", color:"#c9963a", display:"block" }}>{totalWC.toLocaleString()}</span><span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:"0.5rem", textTransform:"uppercase", letterSpacing:"0.15em", color:"#b89a6e" }}>Words</span></div>
        <div style={{ textAlign:"center" }}><span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:"0.95rem", color:"#c9963a", display:"block" }}>{chapters.length}</span><span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:"0.5rem", textTransform:"uppercase", letterSpacing:"0.15em", color:"#b89a6e" }}>Chapters</span></div>
      </div>
    </div>
  );

  return (
    <div style={{ width:"100%", height:"100%", display:"flex", flexDirection:"column", background:"#f3ede0" }}>
      {/* Header */}
      <div style={{ background:"#110e08", color:"#faf7f0", padding:"0 1.25rem", display:"flex", alignItems:"center", justifyContent:"space-between", height:52, borderBottom:"3px solid #c9963a", flexShrink:0 }}>
        <div style={{ display:"flex", alignItems:"center", gap:"0.75rem" }}>
          {isMobile && (
            <button onClick={()=>setDrawerOpen(true)} style={{ background:"none", border:"none", color:"#c9963a", cursor:"pointer", fontSize:"1.3rem", padding:"0.2rem", lineHeight:1 }}>☰</button>
          )}
          <div style={{ fontFamily:"'Playfair Display',serif", fontSize:"1.35rem", fontStyle:"italic", color:"#c9963a" }}>Folio</div>
        </div>
        {!isSmall && <div style={{ fontFamily:"'Lora',serif", fontSize:"0.78rem", fontStyle:"italic", color:"#b89a6e" }}>{greet}, {user.charAt(0).toUpperCase()+user.slice(1)}.</div>}
        <div style={{ display:"flex", alignItems:"center", gap:"0.5rem" }}>
          <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:"0.62rem", color:"#c9963a", opacity:saved?1:0, transition:"opacity 0.3s" }}>✓ saved</span>
          {!isSmall && <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:"0.68rem", color:"#b89a6e" }}>{totalWC.toLocaleString()} words</span>}
          {!isSmall && <button onClick={exportBook} style={{ fontFamily:"'Lora',serif", fontSize:"0.72rem", padding:"0.3rem 0.8rem", borderRadius:2, cursor:"pointer", border:"1px solid #b89a6e", background:"transparent", color:"#faf7f0" }}>Export HTML</button>}
          <button onClick={downloadPDF} style={{ fontFamily:"'Lora',serif", fontSize:"0.72rem", padding:"0.3rem 0.8rem", borderRadius:2, cursor:"pointer", border:"none", background:"#8b2020", color:"#faf7f0", display:"flex", alignItems:"center", gap:"0.3rem" }}>
          {isSmall ? "PDF" : "Download PDF"}
          </button>
          <button onClick={doSave} style={{ fontFamily:"'Lora',serif", fontSize:"0.72rem", padding:"0.3rem 0.8rem", borderRadius:2, cursor:"pointer", border:"none", background:"#c9963a", color:"#110e08", fontWeight:600 }}>Save</button>
          <button onClick={onSignOut} style={{ fontFamily:"'Lora',serif", fontSize:"0.72rem", padding:"0.3rem 0.7rem", borderRadius:2, cursor:"pointer", border:"1px solid #5a2020", background:"transparent", color:"#c48080" }} title="Sign out">↩</button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobile && drawerOpen && (
        <>
          <div onClick={()=>setDrawerOpen(false)} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.55)", zIndex:200 }}/>
          <div style={{ position:"fixed", top:0, left:0, bottom:0, width:260, zIndex:201, boxShadow:"4px 0 24px rgba(0,0,0,0.4)" }}>
            <SidebarContent/>
          </div>
        </>
      )}

      {/* Body */}
      <div style={{ display:"flex", flex:1, overflow:"hidden" }}>
        {/* Desktop sidebar */}
        {!isMobile && !focusMode && (
          <div style={{ width:248, minWidth:248, flexShrink:0, overflow:"hidden" }}>
            <SidebarContent/>
          </div>
        )}

        {/* Editor */}
        <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden", background:"#faf7f0" }}>
          {/* Toolbar */}
          {!focusMode && (
            <div style={{ display:"flex", alignItems:"center", padding:"0.4rem 1.5rem", borderBottom:"1px solid #ddd5c0", gap:"0.15rem", background:"#faf7f0", flexShrink:0, flexWrap:"wrap" }}>
              {[["bold","B","bold"],["italic","I","italic"],["underline","U","underline"]].map(([cmd,lbl,style]) => (
                <button key={cmd} onMouseDown={e=>{e.preventDefault();fmt(cmd)}} style={{ background:"none", border:"none", padding:"0.25rem 0.42rem", cursor:"pointer", color:"#7a5f3a", borderRadius:2, fontSize:"0.86rem", fontFamily:"'Lora',serif" }}>
                  {cmd==="bold"?<b>{lbl}</b>:cmd==="italic"?<i>{lbl}</i>:<u>{lbl}</u>}
                </button>
              ))}
              <div style={{ width:1, height:16, background:"#ddd5c0", margin:"0 0.2rem" }}/>
              <button onMouseDown={e=>{e.preventDefault();fmt("formatBlock","h3")}} style={{ background:"none", border:"none", padding:"0.25rem 0.42rem", cursor:"pointer", color:"#7a5f3a", borderRadius:2, fontSize:"0.86rem", fontFamily:"'Lora',serif" }}>H</button>
              <button onMouseDown={e=>{e.preventDefault();fmt("formatBlock","blockquote")}} style={{ background:"none", border:"none", padding:"0.25rem 0.42rem", cursor:"pointer", color:"#7a5f3a", borderRadius:2, fontSize:"0.86rem", fontFamily:"'Lora',serif" }}>❝</button>
              <div style={{ width:1, height:16, background:"#ddd5c0", margin:"0 0.2rem" }}/>
              <button onMouseDown={e=>{e.preventDefault();document.execCommand("undo")}} style={{ background:"none", border:"none", padding:"0.25rem 0.42rem", cursor:"pointer", color:"#7a5f3a", borderRadius:2, fontSize:"0.86rem" }}>↩</button>
              <button onMouseDown={e=>{e.preventDefault();document.execCommand("redo")}} style={{ background:"none", border:"none", padding:"0.25rem 0.42rem", cursor:"pointer", color:"#7a5f3a", borderRadius:2, fontSize:"0.86rem" }}>↪</button>
              <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:"0.66rem", color:"#b89a6e", marginLeft:"0.5rem" }}>{chapterWC.toLocaleString()} words</span>
              {isMobile && <button onClick={downloadPDF} style={{ background:"#8b2020", border:"none", cursor:"pointer", fontFamily:"'Lora',serif", fontSize:"0.7rem", color:"#faf7f0", padding:"0.22rem 0.6rem", borderRadius:2, marginLeft:"0.3rem" }}>📄 PDF</button>}
              <button onClick={()=>setFocusMode(true)} style={{ marginLeft:"auto", background:"none", border:"none", cursor:"pointer", fontFamily:"'Lora',serif", fontSize:"0.72rem", fontStyle:"italic", color:"#7a5f3a" }}>✦ focus</button>
            </div>
          )}
          {focusMode && (
            <button onClick={()=>setFocusMode(false)} style={{ position:"fixed", top:"1rem", right:"1rem", zIndex:200, background:"rgba(250,247,240,0.95)", border:"1px solid #ddd5c0", borderRadius:2, padding:"0.28rem 0.75rem", fontFamily:"'Lora',serif", fontSize:"0.72rem", fontStyle:"italic", color:"#7a5f3a", cursor:"pointer" }}>✦ exit focus</button>
          )}

          {/* Chapter header */}
          <div style={{ padding:"1.5rem 2.5rem 0", ...(focusMode?{maxWidth:720,margin:"0 auto",padding:"2rem 1.5rem 0",width:"100%"}:{}) }}>
            <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:"0.62rem", textTransform:"uppercase", letterSpacing:"0.25em", color:"#b89a6e", display:"block", marginBottom:"0.4rem" }}>CHAPTER {ROMAN[activeIdx]||activeIdx+1}</span>
            <input id="chTitleInput" style={{ fontFamily:"'Playfair Display',serif", fontSize:"1.8rem", fontStyle:"italic", color:"#110e08", border:"none", background:"transparent", outline:"none", width:"100%", borderBottom:"2px solid #e8dfc8", paddingBottom:"0.35rem" }}
              placeholder="Chapter Title…"
              value={activeChapter?.title||""}
              onChange={e=>setChapters(prev=>prev.map(c=>c.id===activeId?{...c,title:e.target.value}:c))}/>
          </div>

          {/* Editor area */}
          <div style={{ flex:1, overflowY:"auto", padding:"1.2rem 2.5rem 4rem", ...(focusMode?{display:"flex",justifyContent:"center",padding:"1.5rem 1.5rem 4rem"}:{}) }}>
            <div
              ref={editorRef}
              contentEditable
              suppressContentEditableWarning
              onInput={handleEditorInput}
              style={{ minHeight:500, outline:"none", fontFamily:"'Lora',Georgia,serif", fontSize:"1.03rem", lineHeight:1.95, color:"#110e08", caretColor:"#7a1c1c", maxWidth:660, width:"100%" }}
            />
          </div>
        </div>

        {/* Right panel */}
        {!isMobile && !focusMode && (
          <div style={{ width:208, minWidth:208, background:"#f3ede0", borderLeft:"1px solid #ddd5c0", overflowY:"auto", padding:"1rem", flexShrink:0 }}>
            {/* Goal */}
            <div style={{ marginBottom:"1.35rem" }}>
              <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:"0.56rem", textTransform:"uppercase", letterSpacing:"0.2em", color:"#b89a6e", marginBottom:"0.6rem", paddingBottom:"0.32rem", borderBottom:"1px solid #ddd5c0" }}>Daily Goal</div>
              <div style={{ display:"flex", justifyContent:"center", marginBottom:"0.5rem" }}>
                <svg width="86" height="86" viewBox="0 0 90 90" style={{ transform:"rotate(-90deg)" }}>
                  <circle cx="45" cy="45" r="35" fill="none" stroke="#e8dfc8" strokeWidth="6"/>
                  <circle cx="45" cy="45" r="35" fill="none" stroke="#c9963a" strokeWidth="6" strokeLinecap="round" strokeDasharray="220" strokeDashoffset={ringOffset} style={{ transition:"stroke-dashoffset 0.5s ease" }}/>
                </svg>
              </div>
              <div style={{ textAlign:"center", fontFamily:"'JetBrains Mono',monospace", fontSize:"0.6rem", color:"#7a5f3a" }}>{chapterWC.toLocaleString()} / {dailyGoal.toLocaleString()} words</div>
              <div style={{ display:"flex", alignItems:"center", gap:"0.4rem", marginTop:"0.5rem" }}>
                <label style={{ fontSize:"0.7rem", color:"#7a5f3a", fontStyle:"italic", flex:1 }}>Daily target</label>
                <input type="number" value={dailyGoal} min="50" max="10000" step="50" onChange={e=>setDailyGoal(parseInt(e.target.value)||500)} style={{ width:56, background:"#faf7f0", border:"1px solid #ddd5c0", borderRadius:2, padding:"0.16rem 0.32rem", fontFamily:"'JetBrains Mono',monospace", fontSize:"0.7rem", color:"#110e08", outline:"none" }}/>
              </div>
            </div>
            {/* Notes */}
            <div style={{ marginBottom:"1.35rem" }}>
              <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:"0.56rem", textTransform:"uppercase", letterSpacing:"0.2em", color:"#b89a6e", marginBottom:"0.6rem", paddingBottom:"0.32rem", borderBottom:"1px solid #ddd5c0" }}>Chapter Notes</div>
              <textarea value={notes} onChange={e=>{setNotes(e.target.value);setChapters(prev=>prev.map(c=>c.id===activeId?{...c,notes:e.target.value}:c))}} placeholder="Ideas, plot points…" style={{ width:"100%", background:"#faf7f0", border:"1px solid #ddd5c0", borderRadius:2, padding:"0.42rem", fontFamily:"'Lora',serif", fontSize:"0.76rem", fontStyle:"italic", color:"#7a5f3a", resize:"none", height:88, outline:"none", lineHeight:1.6 }}/>
            </div>
            {/* Characters */}
            <div style={{ marginBottom:"1.35rem" }}>
              <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:"0.56rem", textTransform:"uppercase", letterSpacing:"0.2em", color:"#b89a6e", marginBottom:"0.6rem", paddingBottom:"0.32rem", borderBottom:"1px solid #ddd5c0" }}>Characters</div>
              <div>{characters.map(c=><span key={c} style={{ display:"inline-block", background:"#faf7f0", border:"1px solid #ddd5c0", borderRadius:12, padding:"0.16rem 0.5rem", fontSize:"0.7rem", margin:"0.16rem", color:"#7a5f3a" }}>{c}</span>)}</div>
              <input type="text" value={newChar} onChange={e=>setNewChar(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&newChar.trim()){setCharacters(p=>[...p,newChar.trim()]);setNewChar("");}}} placeholder="Add character…" style={{ width:"100%", background:"#faf7f0", border:"1px dashed #c4b090", borderRadius:2, padding:"0.26rem 0.42rem", fontFamily:"'Lora',serif", fontSize:"0.7rem", fontStyle:"italic", color:"#7a5f3a", outline:"none", marginTop:"0.35rem" }}/>
            </div>
            {/* Mood */}
            <div>
              <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:"0.56rem", textTransform:"uppercase", letterSpacing:"0.2em", color:"#b89a6e", marginBottom:"0.6rem", paddingBottom:"0.32rem", borderBottom:"1px solid #ddd5c0" }}>Mood</div>
              <div>{MOODS.map(m=><span key={m} onClick={()=>setMood(mood===m?"":m)} style={{ display:"inline-block", fontSize:"0.68rem", background: mood===m?"#f5edda":"#faf7f0", border: mood===m?"1px solid #c9963a":"1px solid #ddd5c0", borderRadius:10, padding:"0.16rem 0.48rem", cursor:"pointer", color: mood===m?"#110e08":"#7a5f3a", margin:"0.15rem 0.15rem 0 0" }}>{m}</span>)}</div>
            </div>
          </div>
        )}
      </div>

      {/* Editor CSS */}
      <style>{`
        [contenteditable]:empty:before { content: "Begin your story here…"; color: #b89a6e; font-style: italic; pointer-events: none; }
        [contenteditable] p { margin-bottom: 1.15em; }
        [contenteditable]:not(:empty) p:first-child::first-letter { font-family: 'Playfair Display', serif; font-size: 3.2em; float: left; line-height: 0.82; margin: 0.05em 0.1em 0 0; color: #7a1c1c; }
        [contenteditable] h3 { font-family: 'Playfair Display', serif; font-size: 1.2rem; font-style: italic; margin: 1.5rem 0 0.6rem; color: #7a5f3a; }
        [contenteditable] blockquote { border-left: 3px solid #b89a6e; margin: 1rem 0; padding: 0.5rem 1rem; color: #7a5f3a; font-style: italic; }
      `}</style>
    </div>
  );
}

/* ══════════════════════════════════════════
   ROOT
══════════════════════════════════════════ */
export default function FolioApp() {
  const [screen, setScreen] = useState("login");
  const [user, setUser] = useState("");
  const [trans, setTrans] = useState(false);
  const [transMsg, setTransMsg] = useState("");

  const transition = (msg, cb) => {
    setTransMsg(msg); setTrans(true);
    setTimeout(() => { cb(); setTimeout(() => setTrans(false), 400); }, 1000);
  };

  const handleLogin = (name) => transition("Opening your journal…", () => { setUser(name); setScreen("app"); });
  const handleSignOut = () => transition("Signing out…", () => { setUser(""); setScreen("login"); });

  return (
    <div style={{ width:"100vw", height:"100vh", overflow:"hidden", fontFamily:"'Lora',Georgia,serif", position:"relative" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,700&family=Lora:ital,wght@0,400;0,500;1,400&family=JetBrains+Mono:wght@400;500&display=swap');
        *,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
        html,body,#root{width:100%;height:100%;overflow:hidden}
        ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-thumb{background:#b89a6e;border-radius:3px}
        ::selection{background:rgba(201,150,58,0.25)}
      `}</style>

      {screen === "login" && <LoginScreen onLogin={handleLogin}/>}
      {screen === "app"   && <AppScreen user={user} onSignOut={handleSignOut}/>}

      {/* Transition overlay */}
      <div style={{ position:"fixed", inset:0, background:"#110e08", zIndex:9999, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", opacity: trans?1:0, pointerEvents: trans?"all":"none", transition:"opacity 0.4s ease" }}>
        <div style={{ fontFamily:"'Playfair Display',serif", fontSize:"3rem", fontStyle:"italic", color:"#c9963a" }}>Folio</div>
        <div style={{ fontFamily:"'Lora',serif", fontStyle:"italic", color:"rgba(250,247,240,0.45)", marginTop:"0.75rem", fontSize:"0.85rem" }}>{transMsg}</div>
        <div style={{ color:"#c9963a", letterSpacing:"0.3em", fontSize:"1.2rem", marginTop:"0.5rem" }}>· · ·</div>
      </div>
    </div>
  );
}