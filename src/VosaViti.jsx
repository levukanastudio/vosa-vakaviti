import { useState, useEffect, useCallback } from "react";

// ─── Design tokens (ocean teal + warm sand + deep navy) ───────────────────
const T = {
  navy:   "#0D2137",
  teal:   "#1A7A6E",
  tealLt: "#2AA89A",
  tealXl: "#E0F4F2",
  sand:   "#F5EFE0",
  sandDk: "#E8DFC8",
  coral:  "#D95F3B",
  coralLt:"#FAE8E2",
  gold:   "#E8A020",
  goldLt: "#FEF3DC",
  white:  "#FFFFFF",
  ink:    "#0D2137",
  muted:  "#5A7080",
  border: "#D4E4E2",
  bg:     "#F7F9F8",
};

// ─── Data ─────────────────────────────────────────────────────────────────
const LESSONS = [
  {
    id:"l1", title:"Sentence structure", icon:"🏛️",
    xp:30, color:T.teal, bg:T.tealXl,
    desc:"Master Verb → Object → Subject order",
    type:"order",
    exercises:[
      {en:"The man eats food.",words:["E","kana","na kakana","na tagane"],answer:["E","kana","na kakana","na tagane"],note:"E (marker) → kana (eats) → na kakana (food) → na tagane (man)"},
      {en:"The woman goes to the village.",words:["E","lako","ki na koro","na yalewa"],answer:["E","lako","ki na koro","na yalewa"],note:"Tense marker → verb → destination → subject"},
      {en:"The child drinks water.",words:["E","gunu","na wai","na gone"],answer:["E","gunu","na wai","na gone"],note:"E → gunu (drink) → wai (water) → gone (child)"},
      {en:"They went to Suva.",words:["A","lako","ki Suva","iratou"],answer:["A","lako","ki Suva","iratou"],note:"A (past) → lako → destination → iratou (they)"},
      {en:"We will eat together.",words:["Na","kana","vata","keda"],answer:["Na","kana","vata","keda"],note:"Na (future) → kana → vata (together) → keda (we)"},
    ]
  },
  {
    id:"l2", title:"Tense particles", icon:"⏱️",
    xp:25, color:T.coral, bg:T.coralLt,
    desc:"a · e · na · sa — how time works in Fijian",
    type:"mc",
    exercises:[
      {q:"a lako",prompt:"What tense?",a:"Past — went",opts:["Past — went","Present — goes","Future — will go","Negative — did not go"]},
      {q:"e lako",prompt:"What tense?",a:"Present / neutral — goes",opts:["Present / neutral — goes","Past — went","Future — will go","Completed — has gone"]},
      {q:"na lako",prompt:"What tense?",a:"Future — will go",opts:["Future — will go","Past — went","Present","Continuous"]},
      {q:"sa lako tiko",prompt:"What does tiko add?",a:"Continuous — is going right now",opts:["Continuous — is going right now","Past completion","Future intention","Negative"]},
      {q:"sega ni lako",prompt:"What does this mean?",a:"Did not go / not going (negative)",opts:["Did not go / not going (negative)","Will go","Going soon","Went eagerly"]},
      {q:"I want to say 'she will eat'. Which particle before kana?",prompt:"Choose the tense particle",a:"na",opts:["na","a","e","sa"]},
    ]
  },
  {
    id:"l3", title:"Pronoun system", icon:"👥",
    xp:35, color:"#6B4FA0", bg:"#EEE8F8",
    desc:"inclusive vs exclusive 'we' — Fijian's trickiest feature",
    type:"mc",
    exercises:[
      {q:"au",prompt:"What is this pronoun?",a:"I / me",opts:["I / me","you","he/she","we (all)"]},
      {q:"koya",prompt:"What is this pronoun?",a:"he / she / it",opts:["he / she / it","I","you","they"]},
      {q:"kedaru",prompt:"What is this pronoun?",a:"we two — you AND me (inclusive)",opts:["we two — you AND me (inclusive)","we two — not you (exclusive)","you two","they two"]},
      {q:"keirau",prompt:"What is this pronoun?",a:"we two — NOT you (exclusive)",opts:["we two — NOT you (exclusive)","we two — incl. you","you and I","they two"]},
      {q:"keda",prompt:"What is this pronoun?",a:"we all — including you",opts:["we all — including you","we all — not you","you all","they all"]},
      {q:"keimami",prompt:"What is this pronoun?",a:"we — excluding you",opts:["we — excluding you","we — including you","you all","I and he"]},
      {q:"iratou",prompt:"What is this pronoun?",a:"they (plural)",opts:["they (plural)","we","you all","he and she"]},
    ]
  },
  {
    id:"l4", title:"Possession", icon:"🔑",
    xp:30, color:T.gold, bg:T.goldLt,
    desc:"noqu · kequ · mequ — three ways to say 'my'",
    type:"mc",
    exercises:[
      {q:"noqu vale",prompt:"What does this mean?",a:"my house — I own it",opts:["my house — I own it","my food to eat","my drink","your house"]},
      {q:"kequ kakana",prompt:"What does this mean?",a:"my food — for me to eat",opts:["my food — for me to eat","my food I own","your food","his food"]},
      {q:"mequ ti",prompt:"What does this mean?",a:"my tea — for me to drink",opts:["my tea — for me to drink","my tea I own","your tea","her tea"]},
      {q:"noqu ti vs mequ ti",prompt:"What is the difference?",a:"noqu = I own it; mequ = I will drink it",opts:["noqu = I own it; mequ = I will drink it","noqu = past; mequ = future","no difference","noqu = formal; mequ = informal"]},
      {q:"Au tovolea me'u kana na ___ kakana.",prompt:"Fill in: my food (I will eat it)",a:"kequ",opts:["kequ","noqu","mequ","nona"]},
    ]
  },
  {
    id:"l5", title:"Verb suffixes", icon:"🔧",
    xp:30, color:"#2E7D5B", bg:"#E5F4EC",
    desc:"transitive suffixes -va · -ta · -ca · -taka",
    type:"mc",
    exercises:[
      {q:"seleva",prompt:"What does this transitive verb mean?",a:"cut it",opts:["cut it","hit it","eat it","drink it"]},
      {q:"mokuta",prompt:"What does this transitive verb mean?",a:"hit it / someone",opts:["hit it / someone","cut it","run with it","hold it"]},
      {q:"Which suffix makes a verb more forceful?",prompt:"Choose the correct answer",a:"-raka / -laka",opts:["-raka / -laka","-ni","-tiko","-na"]},
      {q:"lako lako",prompt:"What effect do repeated syllables have?",a:"Emphasis — keep going / go quickly",opts:["Emphasis — keep going / go quickly","Past tense","Question form","Plural"]},
      {q:"cicivaka na isele",prompt:"What does this mean?",a:"run with the knife",opts:["run with the knife","cut with the knife","find the knife","sharpen the knife"]},
    ]
  },
];

const FLASHCARD_SETS = [
  { id:"fc1", title:"Greetings & basics", icon:"👋", color:T.teal,
    cards:[
      {f:"bula",e:"hello / life / health",note:"The most important Fijian word — also means 'cheers'"},
      {f:"vinaka",e:"thank you / good",note:"vinaka vakalevu = thank you very much"},
      {f:"moce",e:"goodbye / goodnight",note:"Used for farewell and bedtime"},
      {f:"io",e:"yes",note:"Simple agreement"},
      {f:"sega",e:"no",note:"sega na leqa = no problem / you're welcome"},
      {f:"lako mai",e:"come here",note:"lako = go, mai = come/from"},
      {f:"tovolea",e:"to try / want / attempt",note:"Au tovolea = I am trying"},
      {f:"kila",e:"to know / understand",note:"O kila? = Do you know?"},
    ]
  },
  { id:"fc2", title:"Family & people", icon:"👨‍👩‍👧", color:"#6B4FA0",
    cards:[
      {f:"tama",e:"father",note:"tama-qu = my father"},
      {f:"tina",e:"mother",note:"tina-qu = my mother"},
      {f:"gone",e:"child",note:"gone levu = adult (lit. big child)"},
      {f:"tagane",e:"man",note:"Used for adult male"},
      {f:"yalewa",e:"woman",note:"Used for adult female"},
      {f:"tuaka",e:"older sibling",note:"Same word for brother or sister"},
      {f:"ganena",e:"younger sibling",note:"Sibling of same sex"},
      {f:"wekani",e:"relatives / kin",note:"Extended family — very important in Fijian society"},
    ]
  },
  { id:"fc3", title:"Culture & ceremony", icon:"🪴", color:T.coral,
    cards:[
      {f:"yaqona",e:"kava (ceremonial drink)",note:"Central to all formal Fijian ceremonies"},
      {f:"vanua",e:"land / community / place",note:"One of the most important concepts in Fijian identity"},
      {f:"kerekere",e:"requesting a favour from kin",note:"Social custom — refusal is very difficult"},
      {f:"meke",e:"traditional song and dance",note:"Combines storytelling, music and movement"},
      {f:"solevu",e:"communal feast / gathering",note:"Large ceremonial gathering"},
      {f:"tokatoka",e:"household group",note:"The smallest unit of Fijian social organisation"},
      {f:"mataqali",e:"clan / landowning unit",note:"The fundamental unit of Fijian land rights"},
      {f:"turaga",e:"chief / leader",note:"Traditional authority figure"},
    ]
  },
  { id:"fc4", title:"Verbs & action", icon:"⚡", color:"#2E7D5B",
    cards:[
      {f:"lako",e:"go / walk",note:"lako mai = come here, lako yani = go there"},
      {f:"kana",e:"eat",note:"Na kakana = food (noun form)"},
      {f:"gunu",e:"drink",note:"Also used for eating soft fruit, ice cream, pills"},
      {f:"lomani",e:"love / care for deeply",note:"Au lomani iko = I love you"},
      {f:"totoka",e:"beautiful / attractive",note:"E totoka = it is beautiful"},
      {f:"dredre",e:"difficult / hard",note:"Stress on FIRST syllable — exception to the rule"},
      {f:"vakasama",e:"to think / consider",note:"Lit. to make thoughts"},
      {f:"vakamacala",e:"to explain / make clear",note:"vaka = causative prefix"},
    ]
  },
];

const CULTURAL_FACTS = [
  {title:"Yaqona ceremony",icon:"🪴",text:"Yaqona (kava) is presented to chiefs when entering a village. Never refuse a bilo (cup) on your first visit — it is a sign of respect and acceptance."},
  {title:"Kerekere",icon:"🤝",text:"Kerekere is the custom of requesting something from a relative. Refusing is considered deeply offensive. It reinforces communal bonds over individual ownership."},
  {title:"Vanua",icon:"🌊",text:"Vanua means land, but also community, identity, and people. A Fijian's vanua is their spiritual and social anchor — where their ancestors are buried."},
  {title:"The Fijian smile",icon:"😊",text:"The Fijian smile (as Gatty notes) can serve to charm, disarm and put visitors at ease. It is not always a sign of agreement — direct confrontation is avoided."},
  {title:"Meke",icon:"🎶",text:"Meke combines song, dance and storytelling. Each meke belongs to a specific clan or village and tells their history. Learning one is a deep cultural honour."},
];

function shuffle(a) { return [...a].sort(() => Math.random() - 0.5); }

// ─── XP helpers ─────────────────────────────────────────────────────────
function xpToLevel(xp) {
  if (xp < 100) return { level: 1, title: "Novice", next: 100 };
  if (xp < 250) return { level: 2, title: "Learner", next: 250 };
  if (xp < 500) return { level: 3, title: "Explorer", next: 500 };
  if (xp < 900) return { level: 4, title: "Speaker", next: 900 };
  if (xp < 1500) return { level: 5, title: "Fluent", next: 1500 };
  return { level: 6, title: "Master", next: 9999 };
}

// ─── Styles (inline) ─────────────────────────────────────────────────────
const S = {
  app: { minHeight:"100vh", background:T.bg, fontFamily:"'Segoe UI', system-ui, sans-serif", color:T.ink },
  // Nav
  nav: { background:T.navy, padding:"0 20px", display:"flex", alignItems:"center", justifyContent:"space-between", height:56, position:"sticky", top:0, zIndex:100 },
  navLogo: { color:T.white, fontWeight:700, fontSize:18, letterSpacing:.5, display:"flex", alignItems:"center", gap:8 },
  navStats: { display:"flex", gap:16, alignItems:"center" },
  statPill: (c) => ({ background:"rgba(255,255,255,0.12)", border:`1px solid rgba(255,255,255,0.2)`, borderRadius:20, padding:"4px 12px", color:T.white, fontSize:13, fontWeight:600, display:"flex", alignItems:"center", gap:5 }),
  // Bottom nav
  bottomNav: { position:"fixed", bottom:0, left:0, right:0, background:T.white, borderTop:`1px solid ${T.border}`, display:"flex", zIndex:100 },
  navBtn: (active) => ({ flex:1, padding:"10px 0", border:"none", background:"none", cursor:"pointer", display:"flex", flexDirection:"column", alignItems:"center", gap:3, color: active ? T.teal : T.muted, fontSize:11, fontWeight: active ? 700 : 400 }),
  // Page
  page: { padding:"24px 20px 90px", maxWidth:600, margin:"0 auto" },
  heading: { fontSize:22, fontWeight:700, color:T.navy, marginBottom:4 },
  sub: { fontSize:14, color:T.muted, marginBottom:24 },
  // Cards
  card: (extra={}) => ({ background:T.white, border:`1px solid ${T.border}`, borderRadius:16, padding:"18px 20px", marginBottom:12, ...extra }),
  lessonCard: (color, bg, done) => ({ background: done ? bg : T.white, border:`1.5px solid ${done ? color : T.border}`, borderRadius:16, padding:"16px 18px", marginBottom:10, cursor:"pointer", transition:"all .18s", display:"flex", alignItems:"center", gap:14 }),
  iconBox: (color, bg) => ({ width:44, height:44, borderRadius:12, background:bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0 }),
  // XP bar
  xpBarWrap: { height:8, background:T.sandDk, borderRadius:6, margin:"8px 0" },
  xpBar: (pct) => ({ height:"100%", borderRadius:6, background:`linear-gradient(90deg,${T.teal},${T.tealLt})`, width:`${Math.min(pct,100)}%`, transition:"width .5s" }),
  // Buttons
  btn: (color=T.teal, ghost=false) => ({
    padding:"12px 24px", borderRadius:12, border: ghost ? `1.5px solid ${color}` : "none",
    background: ghost ? "transparent" : color, color: ghost ? color : T.white,
    fontWeight:700, fontSize:15, cursor:"pointer", transition:"opacity .15s", width:"100%", marginTop:8
  }),
  // Quiz
  optBtn: (state) => ({
    padding:"13px 16px", borderRadius:12, border:`1.5px solid ${state==="correct"?T.teal:state==="wrong"?T.coral:T.border}`,
    background: state==="correct"?T.tealXl:state==="wrong"?T.coralLt:T.white,
    color: state==="correct"?T.teal:state==="wrong"?T.coral:T.ink,
    fontWeight: state!=="none" ? 700 : 500, fontSize:14, cursor: state!=="none"?"default":"pointer",
    textAlign:"left", width:"100%", marginBottom:8, transition:"all .18s"
  }),
  // Flash card
  flipCard: (flipped) => ({
    width:"100%", height:180, perspective:800, cursor:"pointer", marginBottom:16,
  }),
  flipFront: (flipped) => ({
    position:"absolute", width:"100%", height:"100%", borderRadius:18,
    background:`linear-gradient(135deg,${T.navy},${T.teal})`,
    display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
    backfaceVisibility:"hidden", transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
    transition:"transform .45s", color:T.white
  }),
  flipBack: (flipped) => ({
    position:"absolute", width:"100%", height:"100%", borderRadius:18,
    background:T.sand, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
    backfaceVisibility:"hidden", transform: flipped ? "rotateY(0deg)" : "rotateY(-180deg)",
    transition:"transform .45s", padding:20, textAlign:"center"
  }),
  badge: (color, bg) => ({ display:"inline-block", background:bg, color, borderRadius:10, padding:"2px 9px", fontSize:11, fontWeight:700, marginBottom:4 }),
};

// ─── Sub-components ──────────────────────────────────────────────────────

function XPBar({ xp }) {
  const info = xpToLevel(xp);
  const prev = xpToLevel(xp - 1);
  const base = prev.level < info.level ? (info.next - info.xp) : 0;
  const prevThreshold = [0,100,250,500,900,1500][info.level - 1] || 0;
  const pct = ((xp - prevThreshold) / (info.next - prevThreshold)) * 100;
  return (
    <div style={S.card({ marginBottom:16 })}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:4 }}>
        <span style={{ fontWeight:700, fontSize:15, color:T.navy }}>Level {info.level} · {info.title}</span>
        <span style={{ fontSize:13, color:T.teal, fontWeight:700 }}>{xp} XP</span>
      </div>
      <div style={S.xpBarWrap}><div style={S.xpBar(pct)} /></div>
      <div style={{ fontSize:12, color:T.muted, marginTop:2 }}>{info.next - xp} XP to level {info.level + 1}</div>
    </div>
  );
}

function StreakCard({ streak }) {
  const days = ["M","T","W","T","F","S","S"];
  const today = new Date().getDay();
  return (
    <div style={S.card({ display:"flex", gap:14, alignItems:"center" })}>
      <div style={{ fontSize:36 }}>🔥</div>
      <div style={{ flex:1 }}>
        <div style={{ fontWeight:700, fontSize:16, color:T.navy }}>{streak}-day streak</div>
        <div style={{ display:"flex", gap:5, marginTop:8 }}>
          {days.map((d,i) => {
            const filled = i < (streak % 7) || streak >= 7;
            return (
              <div key={i} style={{
                width:30, height:30, borderRadius:8,
                background: filled ? T.teal : T.sandDk,
                color: filled ? T.white : T.muted,
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:11, fontWeight:700
              }}>{d}</div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function CulturalFact({ fact }) {
  return (
    <div style={S.card({ background: T.navy, borderColor: T.navy })}>
      <div style={{ fontSize:11, fontWeight:700, color:T.tealLt, marginBottom:6, textTransform:"uppercase", letterSpacing:.8 }}>Cultural note</div>
      <div style={{ fontSize:16, marginBottom:6 }}>{fact.icon} <span style={{ fontWeight:700, color:T.white }}>{fact.title}</span></div>
      <div style={{ fontSize:14, color:"rgba(255,255,255,0.75)", lineHeight:1.6 }}>{fact.text}</div>
    </div>
  );
}

// ─── Sentence Order Exercise ──────────────────────────────────────────────
function OrderExercise({ ex, onDone }) {
  const [slots, setSlots] = useState(new Array(ex.words.length).fill(null));
  const [bank, setBank] = useState(() => shuffle(ex.words).map((w,i) => ({ w, id:i, used:false })));
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(false);

  const place = (item) => {
    const fi = slots.indexOf(null);
    if (fi === -1 || item.used) return;
    setSlots(s => { const n=[...s]; n[fi]=item; return n; });
    setBank(b => b.map(x => x.id===item.id ? {...x,used:true} : x));
  };
  const remove = (i) => {
    if (checked) return;
    const item = slots[i];
    if (!item) return;
    setSlots(s => { const n=[...s]; n[i]=null; return n; });
    setBank(b => b.map(x => x.id===item.id ? {...x,used:false} : x));
  };
  const check = () => {
    const ok = slots.every((s,i) => s && s.w === ex.answer[i]);
    setChecked(true); setCorrect(ok);
  };
  const clear = () => { setSlots(new Array(ex.words.length).fill(null)); setBank(b=>b.map(x=>({...x,used:false}))); setChecked(false); };

  return (
    <div>
      <div style={{ fontSize:13, color:T.muted, marginBottom:6, fontWeight:600, textTransform:"uppercase", letterSpacing:.5 }}>Arrange into correct Fijian order</div>
      <div style={{ fontSize:18, fontWeight:700, color:T.navy, marginBottom:18, lineHeight:1.4 }}>"{ex.en}"</div>

      {/* Slots */}
      <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:16, minHeight:46 }}>
        {slots.map((s,i) => (
          <div key={i} onClick={() => remove(i)} style={{
            minWidth:64, height:42, borderRadius:10, border:`2px dashed ${s ? T.teal : T.border}`,
            background: s ? T.tealXl : T.white, padding:"0 12px",
            display:"flex", alignItems:"center", justifyContent:"center",
            color: s ? T.teal : T.muted, fontWeight:700, fontSize:14, cursor: s ? "pointer" : "default",
            transition:"all .15s"
          }}>{s ? s.w : "—"}</div>
        ))}
      </div>

      {/* Word bank */}
      <div style={{ fontSize:12, color:T.muted, fontWeight:600, marginBottom:8, textTransform:"uppercase", letterSpacing:.5 }}>Word bank</div>
      <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:16 }}>
        {bank.map(item => (
          <button key={item.id} onClick={() => place(item)} disabled={item.used} style={{
            padding:"8px 14px", borderRadius:20, border:`1.5px solid ${item.used ? T.border : T.teal}`,
            background: item.used ? T.bg : T.tealXl, color: item.used ? T.muted : T.teal,
            fontWeight:700, fontSize:13, cursor: item.used ? "default" : "pointer", opacity: item.used ? .4 : 1,
            transition:"all .15s"
          }}>{item.w}</button>
        ))}
      </div>

      {/* Feedback */}
      {checked && (
        <div style={{ background: correct ? T.tealXl : T.coralLt, border:`1.5px solid ${correct?T.teal:T.coral}`, borderRadius:12, padding:"12px 16px", marginBottom:12 }}>
          <div style={{ fontWeight:700, color: correct?T.teal:T.coral, marginBottom:4 }}>{correct ? "✓ Correct!" : "Not quite"}</div>
          <div style={{ fontSize:13, color:T.muted, lineHeight:1.5 }}>{ex.note}</div>
        </div>
      )}

      <div style={{ display:"flex", gap:8 }}>
        {!checked && <button onClick={clear} style={{ ...S.btn(T.muted, true), width:"auto", padding:"10px 20px", marginTop:0 }}>Clear</button>}
        {!checked && <button onClick={check} disabled={slots.includes(null)} style={{ ...S.btn(T.teal), marginTop:0, opacity: slots.includes(null)?0.5:1 }}>Check</button>}
        {checked && <button onClick={() => onDone(correct)} style={{ ...S.btn(T.teal), marginTop:0 }}>{correct ? "Next →" : "Try again"}</button>}
      </div>
    </div>
  );
}

// ─── MC Exercise ──────────────────────────────────────────────────────────
function MCExercise({ ex, onDone }) {
  const [chosen, setChosen] = useState(null);
  const [opts] = useState(() => shuffle(ex.opts));

  const pick = (o) => { if (chosen) return; setChosen(o); };
  const state = (o) => {
    if (!chosen) return "none";
    if (o === ex.a) return "correct";
    if (o === chosen) return "wrong";
    return "none";
  };
  return (
    <div>
      <div style={{ fontSize:13, color:T.muted, fontWeight:600, textTransform:"uppercase", letterSpacing:.5, marginBottom:6 }}>{ex.prompt}</div>
      <div style={{ fontSize:26, fontWeight:800, color:T.navy, marginBottom:24, fontStyle: ex.q.length > 20 ? "normal" : "italic" }}>{ex.q}</div>
      {opts.map(o => (
        <button key={o} onClick={() => pick(o)} style={S.optBtn(state(o))}>{o}</button>
      ))}
      {chosen && (
        <div style={{ background: chosen===ex.a ? T.tealXl : T.coralLt, border:`1.5px solid ${chosen===ex.a?T.teal:T.coral}`, borderRadius:12, padding:"10px 14px", marginTop:4, marginBottom:8 }}>
          <span style={{ fontWeight:700, color:chosen===ex.a?T.teal:T.coral }}>
            {chosen===ex.a ? "✓ Correct!" : `Correct: ${ex.a}`}
          </span>
        </div>
      )}
      {chosen && <button onClick={() => onDone(chosen===ex.a)} style={S.btn(T.teal)}>Next →</button>}
    </div>
  );
}

// ─── Lesson Screen ────────────────────────────────────────────────────────
function LessonScreen({ lesson, onBack, onComplete }) {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const exs = lesson.exercises;

  const handleDone = (correct) => {
    if (correct) setScore(s => s + 1);
    if (idx + 1 >= exs.length) setDone(true);
    else setIdx(i => i + 1);
  };

  if (done) {
    const pct = Math.round((score / exs.length) * 100);
    const earned = Math.round(lesson.xp * (score / exs.length));
    return (
      <div style={{ ...S.page, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", minHeight:"80vh" }}>
        <div style={{ fontSize:64, marginBottom:16 }}>{pct >= 80 ? "🎉" : pct >= 50 ? "💪" : "📖"}</div>
        <div style={{ fontSize:24, fontWeight:800, color:T.navy, marginBottom:6 }}>Lesson complete!</div>
        <div style={{ fontSize:15, color:T.muted, marginBottom:24 }}>{score}/{exs.length} correct · {pct}%</div>
        <div style={{ background:T.goldLt, border:`1.5px solid ${T.gold}`, borderRadius:14, padding:"12px 24px", marginBottom:24, textAlign:"center" }}>
          <div style={{ fontSize:28, fontWeight:800, color:T.gold }}>+{earned} XP</div>
          <div style={{ fontSize:13, color:T.muted }}>earned this lesson</div>
        </div>
        <button onClick={() => onComplete(earned)} style={S.btn(T.teal)}>Back to lessons</button>
      </div>
    );
  }

  return (
    <div style={{ minHeight:"100vh", background:T.bg }}>
      {/* Header */}
      <div style={{ background:T.white, borderBottom:`1px solid ${T.border}`, padding:"14px 20px", display:"flex", alignItems:"center", gap:12, position:"sticky", top:56, zIndex:10 }}>
        <button onClick={onBack} style={{ background:"none", border:"none", cursor:"pointer", color:T.muted, fontSize:20, padding:0 }}>←</button>
        <div style={{ flex:1 }}>
          <div style={{ fontSize:14, fontWeight:700, color:T.navy }}>{lesson.icon} {lesson.title}</div>
          <div style={S.xpBarWrap}>
            <div style={{ ...S.xpBar(Math.round(((idx) / exs.length) * 100)), background:lesson.color }} />
          </div>
        </div>
        <div style={{ fontSize:13, fontWeight:700, color:T.muted }}>{idx+1}/{exs.length}</div>
      </div>
      <div style={S.page}>
        <div style={S.card()}>
          {lesson.type === "order"
            ? <OrderExercise key={idx} ex={exs[idx]} onDone={handleDone} />
            : <MCExercise key={idx} ex={exs[idx]} onDone={handleDone} />
          }
        </div>
      </div>
    </div>
  );
}

// ─── Flashcard Screen ─────────────────────────────────────────────────────
function FlashcardScreen({ set, onBack, onComplete }) {
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const cards = set.cards;

  const rate = (knew) => {
    if (knew) setScore(s=>s+1);
    if (idx + 1 >= cards.length) { setDone(true); onComplete(knew ? 5 : 2); }
    else { setIdx(i=>i+1); setFlipped(false); }
  };

  if (done) return (
    <div style={{ ...S.page, textAlign:"center", paddingTop:60 }}>
      <div style={{ fontSize:56, marginBottom:12 }}>✨</div>
      <div style={{ fontSize:22, fontWeight:800, color:T.navy, marginBottom:6 }}>Set complete!</div>
      <div style={{ fontSize:15, color:T.muted, marginBottom:24 }}>{score}/{cards.length} cards known</div>
      <button onClick={onBack} style={S.btn(T.teal)}>Back to flashcards</button>
    </div>
  );

  const card = cards[idx];
  return (
    <div style={{ minHeight:"100vh", background:T.bg }}>
      <div style={{ background:T.white, borderBottom:`1px solid ${T.border}`, padding:"14px 20px", display:"flex", alignItems:"center", gap:12, position:"sticky", top:56, zIndex:10 }}>
        <button onClick={onBack} style={{ background:"none", border:"none", cursor:"pointer", color:T.muted, fontSize:20 }}>←</button>
        <div style={{ flex:1 }}>
          <div style={{ fontSize:14, fontWeight:700, color:T.navy }}>{set.icon} {set.title}</div>
          <div style={{ fontSize:12, color:T.muted }}>{idx+1} of {cards.length}</div>
        </div>
      </div>
      <div style={S.page}>
        {/* Flip card using CSS */}
        <div style={{ width:"100%", height:190, marginBottom:16, cursor:"pointer" }} onClick={() => setFlipped(f=>!f)}>
          <div style={{ position:"relative", width:"100%", height:"100%", transformStyle:"preserve-3d", transition:"transform .45s", transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}>
            <div style={S.flipFront(false)}>
              <div style={{ fontSize:13, color:"rgba(255,255,255,.6)", marginBottom:8, textTransform:"uppercase", letterSpacing:.8 }}>Fijian</div>
              <div style={{ fontSize:34, fontWeight:800, letterSpacing:1 }}>{card.f}</div>
              <div style={{ fontSize:13, color:"rgba(255,255,255,.55)", marginTop:12 }}>tap to reveal</div>
            </div>
            <div style={{ ...S.flipBack(false), transform:"rotateY(180deg)" }}>
              <div style={{ fontSize:13, color:T.muted, marginBottom:6, textTransform:"uppercase", letterSpacing:.8 }}>English</div>
              <div style={{ fontSize:22, fontWeight:800, color:T.navy, marginBottom:10 }}>{card.e}</div>
              <div style={{ fontSize:13, color:T.muted, lineHeight:1.5 }}>{card.note}</div>
            </div>
          </div>
        </div>

        {flipped && (
          <div style={{ display:"flex", gap:10 }}>
            <button onClick={()=>rate(false)} style={{ ...S.btn(T.coral), flex:1, marginTop:0 }}>Didn't know</button>
            <button onClick={()=>rate(true)} style={{ ...S.btn(T.teal), flex:1, marginTop:0 }}>Got it!</button>
          </div>
        )}
        {!flipped && (
          <div style={{ textAlign:"center", color:T.muted, fontSize:13, marginTop:8 }}>Tap the card to see the meaning</div>
        )}

        <div style={{ ...S.card({ marginTop:16 }), background:T.navy, borderColor:T.navy }}>
          <div style={{ fontSize:11, fontWeight:700, color:T.tealLt, marginBottom:4, textTransform:"uppercase", letterSpacing:.8 }}>Score this session</div>
          <div style={{ fontSize:22, fontWeight:800, color:T.white }}>{score} / {idx} known so far</div>
        </div>
      </div>
    </div>
  );
}

// ─── Home Screen ──────────────────────────────────────────────────────────
function HomeScreen({ xp, streak, completed, onStartLesson }) {
  const info = xpToLevel(xp);
  const fact = CULTURAL_FACTS[Math.floor(Math.random() * CULTURAL_FACTS.length)];

  return (
    <div style={S.page}>
      <div style={{ fontSize:24, fontWeight:800, color:T.navy, marginBottom:2 }}>Bula! 👋</div>
      <div style={{ fontSize:14, color:T.muted, marginBottom:20 }}>Ready to learn Fijian today?</div>

      <XPBar xp={xp} />
      <StreakCard streak={streak} />

      <div style={{ fontSize:13, fontWeight:700, color:T.muted, textTransform:"uppercase", letterSpacing:.8, margin:"20px 0 10px" }}>Continue learning</div>

      {LESSONS.map(l => {
        const done = completed.includes(l.id);
        return (
          <div key={l.id} style={S.lessonCard(l.color, l.bg, done)} onClick={() => onStartLesson(l)}>
            <div style={S.iconBox(l.color, l.bg)}>{l.icon}</div>
            <div style={{ flex:1 }}>
              <div style={{ fontWeight:700, fontSize:15, color:T.navy, marginBottom:2 }}>{l.title}</div>
              <div style={{ fontSize:12, color:T.muted }}>{l.desc}</div>
            </div>
            <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:4 }}>
              <span style={S.badge(l.color, l.bg)}>+{l.xp} XP</span>
              {done && <span style={{ fontSize:18 }}>✓</span>}
            </div>
          </div>
        );
      })}

      <div style={{ margin:"24px 0 12px" }}>
        <CulturalFact fact={fact} />
      </div>
    </div>
  );
}

// ─── Lessons Screen ───────────────────────────────────────────────────────
function LessonsScreen({ completed, onStartLesson }) {
  return (
    <div style={S.page}>
      <div style={S.heading}>Grammar drills</div>
      <div style={S.sub}>Master Fijian structure one module at a time</div>
      {LESSONS.map(l => {
        const done = completed.includes(l.id);
        return (
          <div key={l.id} style={S.lessonCard(l.color, l.bg, done)} onClick={() => onStartLesson(l)}>
            <div style={S.iconBox(l.color, l.bg)}>{l.icon}</div>
            <div style={{ flex:1 }}>
              <div style={{ fontWeight:700, fontSize:15, color:T.navy, marginBottom:3 }}>{l.title}</div>
              <div style={{ fontSize:12, color:T.muted, marginBottom:6 }}>{l.desc}</div>
              <div style={{ display:"flex", gap:6 }}>
                <span style={S.badge(l.color, l.bg)}>{l.exercises.length} exercises</span>
                <span style={S.badge(T.gold, T.goldLt)}>+{l.xp} XP</span>
              </div>
            </div>
            {done && <div style={{ fontSize:24 }}>✓</div>}
          </div>
        );
      })}
    </div>
  );
}

// ─── Flashcards Screen ────────────────────────────────────────────────────
function FlashcardsScreen({ onStartSet }) {
  return (
    <div style={S.page}>
      <div style={S.heading}>Flashcard sets</div>
      <div style={S.sub}>Tap a card to reveal its meaning</div>
      {FLASHCARD_SETS.map(set => (
        <div key={set.id} style={{ ...S.lessonCard(set.color, T.tealXl, false) }} onClick={() => onStartSet(set)}>
          <div style={S.iconBox(set.color, T.tealXl)}>{set.icon}</div>
          <div style={{ flex:1 }}>
            <div style={{ fontWeight:700, fontSize:15, color:T.navy, marginBottom:2 }}>{set.title}</div>
            <div style={{ fontSize:12, color:T.muted }}>{set.cards.length} cards</div>
          </div>
          <span style={{ fontSize:20, color:T.muted }}>→</span>
        </div>
      ))}

      <div style={{ margin:"20px 0 12px" }}>
        <div style={{ fontSize:13, fontWeight:700, color:T.muted, textTransform:"uppercase", letterSpacing:.8, marginBottom:10 }}>Pronunciation guide</div>
        <div style={S.card()}>
          {[["b","= mb (like 'number')"],["d","= nd (like 'candy')"],["c","= th (like 'the')"],["q","= ng (like 'sing')"],["g","= ng before vowel"],["stress","2nd to last syllable (mostly)"]].map(([k,v]) => (
            <div key={k} style={{ display:"flex", gap:12, padding:"7px 0", borderBottom:`1px solid ${T.border}` }}>
              <code style={{ fontWeight:800, fontSize:15, color:T.teal, minWidth:36, background:T.tealXl, padding:"1px 8px", borderRadius:6, textAlign:"center" }}>{k}</code>
              <span style={{ fontSize:14, color:T.muted, alignSelf:"center" }}>{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Profile Screen ───────────────────────────────────────────────────────
function ProfileScreen({ xp, streak, completed }) {
  const info = xpToLevel(xp);
  const achievements = [
    { icon:"🔥", title:"On fire", desc:"5-day streak", unlocked: streak >= 5 },
    { icon:"📚", title:"Grammar nerd", desc:"Complete 3 grammar lessons", unlocked: completed.length >= 3 },
    { icon:"🌊", title:"Viti explorer", desc:"Complete all lessons", unlocked: completed.length >= LESSONS.length },
    { icon:"⭐", title:"Century", desc:"Reach 100 XP", unlocked: xp >= 100 },
    { icon:"🏆", title:"Gold standard", desc:"Reach 500 XP", unlocked: xp >= 500 },
    { icon:"🌺", title:"Bula spirit", desc:"7-day streak", unlocked: streak >= 7 },
  ];

  return (
    <div style={S.page}>
      <div style={S.heading}>Your progress</div>

      {/* Level card */}
      <div style={{ ...S.card({ background:T.navy, borderColor:T.navy, textAlign:"center", padding:"28px 20px" }) }}>
        <div style={{ fontSize:52 }}>🌺</div>
        <div style={{ fontSize:22, fontWeight:800, color:T.white, marginTop:8 }}>Level {info.level}</div>
        <div style={{ fontSize:15, color:T.tealLt, marginBottom:16 }}>{info.title}</div>
        <div style={{ background:"rgba(255,255,255,.1)", borderRadius:8, height:8, marginBottom:8 }}>
          <div style={{ height:"100%", borderRadius:8, background:T.tealLt, width:`${Math.min(((xp-([0,100,250,500,900,1500][info.level-1]||0))/(info.next-([0,100,250,500,900,1500][info.level-1]||0)))*100,100)}%` }} />
        </div>
        <div style={{ fontSize:13, color:"rgba(255,255,255,.6)" }}>{xp} XP · {info.next - xp} to next level</div>
      </div>

      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10, margin:"16px 0" }}>
        {[
          { label:"Total XP", val:xp, icon:"⚡" },
          { label:"Streak", val:`${streak}d`, icon:"🔥" },
          { label:"Lessons done", val:`${completed.length}/${LESSONS.length}`, icon:"📖" },
        ].map(s => (
          <div key={s.label} style={{ background:T.white, border:`1px solid ${T.border}`, borderRadius:12, padding:"14px 10px", textAlign:"center" }}>
            <div style={{ fontSize:22, marginBottom:4 }}>{s.icon}</div>
            <div style={{ fontSize:20, fontWeight:800, color:T.navy }}>{s.val}</div>
            <div style={{ fontSize:11, color:T.muted, marginTop:2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Achievements */}
      <div style={{ fontSize:13, fontWeight:700, color:T.muted, textTransform:"uppercase", letterSpacing:.8, marginBottom:10 }}>Achievements</div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:24 }}>
        {achievements.map(a => (
          <div key={a.title} style={{ ...S.card({ opacity: a.unlocked ? 1 : 0.45, marginBottom:0, padding:"14px" }), background: a.unlocked ? T.tealXl : T.white, borderColor: a.unlocked ? T.teal : T.border }}>
            <div style={{ fontSize:26, marginBottom:6 }}>{a.icon}</div>
            <div style={{ fontSize:13, fontWeight:700, color: a.unlocked ? T.teal : T.muted }}>{a.title}</div>
            <div style={{ fontSize:11, color:T.muted, marginTop:2 }}>{a.desc}</div>
          </div>
        ))}
      </div>

      <div style={S.card({ background:T.sand, borderColor:T.sandDk })}>
        <div style={{ fontSize:13, fontWeight:700, color:T.navy, marginBottom:4 }}>About Vosa Viti</div>
        <div style={{ fontSize:13, color:T.muted, lineHeight:1.6 }}>Built on the Gatty Fijian-English Dictionary (2009). Vocabulary, grammar rules and cultural notes draw directly from this authoritative source. <em>Vosa Viti</em> = "Fijian language / speech".</div>
      </div>
    </div>
  );
}

// ─── Root App ─────────────────────────────────────────────────────────────
export default function VosaViti() {
  const [screen, setScreen] = useState("home");
  const [tab, setTab] = useState("home");
  const [xp, setXp] = useState(45);
  const [streak, setStreak] = useState(4);
  const [completed, setCompleted] = useState(["l1"]);
  const [activeLesson, setActiveLesson] = useState(null);
  const [activeSet, setActiveSet] = useState(null);
  const [xpAnim, setXpAnim] = useState(null);

  const startLesson = (lesson) => { setActiveLesson(lesson); setScreen("lesson"); };
  const startSet = (set) => { setActiveSet(set); setScreen("flashcards"); };

  const completeLesson = (earned) => {
    setXp(x => x + earned);
    setXpAnim(earned);
    setCompleted(c => c.includes(activeLesson.id) ? c : [...c, activeLesson.id]);
    setTimeout(() => setXpAnim(null), 2500);
    setScreen("home"); setTab("home"); setActiveLesson(null);
  };

  const completeSet = (earned) => {
    setXp(x => x + earned);
    setScreen("flashcards"); setTab("flashcards"); setActiveSet(null);
  };

  const navTo = (t) => { setTab(t); setScreen(t); setActiveLesson(null); setActiveSet(null); };

  const navItems = [
    { id:"home", icon:"🏠", label:"Home" },
    { id:"lessons", icon:"📖", label:"Lessons" },
    { id:"flashcards", icon:"🃏", label:"Cards" },
    { id:"profile", icon:"🌺", label:"Profile" },
  ];

  return (
    <div style={S.app}>
      {/* Top nav */}
      <div style={S.nav}>
        <div style={S.navLogo}>
          <span style={{ fontSize:22 }}>🌊</span>
          <span>Vosa Viti</span>
        </div>
        <div style={S.navStats}>
          <div style={S.statPill(T.gold)}>⚡ {xp}</div>
          <div style={S.statPill(T.coral)}>🔥 {streak}</div>
        </div>
      </div>

      {/* XP animation toast */}
      {xpAnim && (
        <div style={{ position:"fixed", top:70, right:20, background:T.gold, color:T.white, fontWeight:800, fontSize:16, padding:"10px 20px", borderRadius:14, zIndex:200, boxShadow:"0 4px 20px rgba(0,0,0,.15)" }}>
          +{xpAnim} XP! ⚡
        </div>
      )}

      {/* Screen routing */}
      {screen === "lesson" && activeLesson && (
        <LessonScreen lesson={activeLesson} onBack={() => { setScreen(tab); setActiveLesson(null); }} onComplete={completeLesson} />
      )}
      {screen === "flashcards" && activeSet && (
        <FlashcardScreen set={activeSet} onBack={() => { setScreen("flashcards"); setActiveSet(null); }} onComplete={completeSet} />
      )}
      {screen !== "lesson" && !(screen === "flashcards" && activeSet) && (
        <>
          {tab === "home" && <HomeScreen xp={xp} streak={streak} completed={completed} onStartLesson={startLesson} />}
          {tab === "lessons" && <LessonsScreen completed={completed} onStartLesson={startLesson} />}
          {tab === "flashcards" && <FlashcardsScreen onStartSet={startSet} />}
          {tab === "profile" && <ProfileScreen xp={xp} streak={streak} completed={completed} />}
        </>
      )}

      {/* Bottom nav — hidden during active lesson/flashcard */}
      {screen !== "lesson" && !(screen === "flashcards" && activeSet) && (
        <div style={S.bottomNav}>
          {navItems.map(n => (
            <button key={n.id} onClick={() => navTo(n.id)} style={S.navBtn(tab === n.id)}>
              <span style={{ fontSize:20 }}>{n.icon}</span>
              <span>{n.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
