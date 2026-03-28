import { useState, useEffect, useCallback } from "react";

/* ═══════════════════════════════════════════════════════════
   THEME SYSTEM
   ═══════════════════════════════════════════════════════════ */
const T = {
  dark: {
    bg:"#09090b", bg2:"#111114", card:"rgba(255,255,255,0.035)", cardH:"rgba(255,255,255,0.06)",
    elev:"#18181b", bdr:"rgba(255,255,255,0.07)", bdrS:"rgba(255,255,255,0.04)",
    tx:"#fafafa", tx2:"#a1a1aa", tx3:"#52525b",
    ac:"#6366f1", acL:"rgba(99,102,241,0.12)", acT:"#a5b4fc",
    ok:"#22c55e", okL:"rgba(34,197,94,0.1)",
    wn:"#f59e0b", wnL:"rgba(245,158,11,0.1)",
    er:"#ef4444", erL:"rgba(239,68,68,0.08)", erB:"rgba(239,68,68,0.2)",
    ring:"rgba(255,255,255,0.06)", nav:"rgba(9,9,11,0.92)", sh:"0 1px 3px rgba(0,0,0,0.4)",
  },
  light: {
    bg:"#f8f9fa", bg2:"#f0f1f3", card:"#ffffff", cardH:"#f5f5f7",
    elev:"#ffffff", bdr:"#e4e4e7", bdrS:"#eeeff1",
    tx:"#09090b", tx2:"#71717a", tx3:"#a1a1aa",
    ac:"#6366f1", acL:"rgba(99,102,241,0.07)", acT:"#4f46e5",
    ok:"#16a34a", okL:"rgba(22,163,74,0.07)",
    wn:"#d97706", wnL:"rgba(217,119,6,0.07)",
    er:"#dc2626", erL:"rgba(220,38,38,0.05)", erB:"rgba(220,38,38,0.15)",
    ring:"#e4e4e7", nav:"rgba(248,249,250,0.92)", sh:"0 1px 3px rgba(0,0,0,0.06)",
  },
};

/* ═══════════════════════════════════════════════════════════
   ICON SYSTEM — Clean SVG, no emojis
   ═══════════════════════════════════════════════════════════ */
const I = ({ n, s = 18, c = "currentColor" }) => {
  const d = {
    home:<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1h-2z"/>,
    card:<path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/>,
    loop:<path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>,
    list:<path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>,
    bar:<path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>,
    bell:<path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>,
    shield:<path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>,
    back:<path d="M10 19l-7-7m0 0l7-7m-7 7h18"/>,
    sun:<><path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707"/><circle cx="12" cy="12" r="4"/></>,
    moon:<path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>,
    user:<path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>,
    users:<path d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/>,
    chev:<path d="M9 5l7 7-7 7"/>,
    up:<path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>,
    dollar:<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>,
    warn:<path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>,
    cal:<path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>,
    zap:<path d="M13 10V3L4 14h7v7l9-11h-7z"/>,
    bld:<path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>,
    eye:<><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>,
    gear:<path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>,
    x:<path d="M6 18L18 6M6 6l12 12"/>,
    check:<path d="M5 13l4 4L19 7"/>,
  };
  return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">{d[n]}</svg>;
};

/* ═══════════════════════════════════════════════════════════
   MOCK DATA
   ═══════════════════════════════════════════════════════════ */
const MEMBERS = {
  family:[
    {id:"p1",name:"Blake",role:"Admin",init:"BP",budget:4500,spent:3280,income:8500},
    {id:"p2",name:"Sarah",role:"Admin",init:"SP",budget:3500,spent:2100,income:6200},
    {id:"k1",name:"Mason",role:"Teen, 16",init:"M",budget:200,spent:187},
    {id:"k2",name:"Lily",role:"Teen, 13",init:"L",budget:150,spent:62},
  ],
  couple:[
    {id:"p1",name:"Blake",role:"Partner",init:"BP",budget:4500,spent:3280,income:8500},
    {id:"p2",name:"Sarah",role:"Partner",init:"SP",budget:3500,spent:2100,income:6200},
  ],
  individual:[
    {id:"p1",name:"Blake",role:"Personal",init:"BP",budget:5000,spent:3680,income:8500},
  ],
};

const TXN = [
  {id:1,v:"Netflix",a:-15.99,d:"Feb 19",cat:"Entertainment",m:"p1",rec:true,flag:false},
  {id:2,v:"Spotify Family",a:-16.99,d:"Feb 18",cat:"Entertainment",m:"p1",rec:true,flag:false},
  {id:3,v:"Whole Foods",a:-127.43,d:"Feb 18",cat:"Groceries",m:"p2",rec:false,flag:false},
  {id:4,v:"Shell Gas",a:-52.10,d:"Feb 17",cat:"Transport",m:"p1",rec:false,flag:false},
  {id:5,v:"Roblox",a:-19.99,d:"Feb 17",cat:"Gaming",m:"k1",rec:false,flag:false},
  {id:6,v:"McDonald's",a:-12.47,d:"Feb 16",cat:"Dining",m:"k1",rec:false,flag:false},
  {id:7,v:"Adobe CC",a:-54.99,d:"Feb 15",cat:"Software",m:"p1",rec:true,flag:false},
  {id:8,v:"Amazon Prime",a:-14.99,d:"Feb 15",cat:"Shopping",m:"p1",rec:true,flag:false},
  {id:9,v:"Planet Fitness",a:-24.99,d:"Feb 14",cat:"Fitness",m:"p1",rec:true,flag:false},
  {id:10,v:"Sephora",a:-45.00,d:"Feb 14",cat:"Personal",m:"p2",rec:false,flag:false},
  {id:11,v:"Target",a:-89.32,d:"Feb 13",cat:"Shopping",m:"p2",rec:false,flag:false},
  {id:12,v:"Steam Store",a:-29.99,d:"Feb 13",cat:"Gaming",m:"k1",rec:false,flag:false},
  {id:13,v:"Flagged Adult Merchant",a:-9.99,d:"Feb 12",cat:"FLAGGED",m:"k1",rec:false,flag:true},
  {id:14,v:"Uber Eats",a:-34.50,d:"Feb 12",cat:"Dining",m:"p1",rec:false,flag:false},
  {id:15,v:"Xfinity",a:-89.99,d:"Feb 10",cat:"Utilities",m:"p1",rec:true,flag:false},
  {id:16,v:"State Farm",a:-165.00,d:"Feb 10",cat:"Insurance",m:"p1",rec:true,flag:false},
  {id:17,v:"Claire's",a:-22.50,d:"Feb 9",cat:"Shopping",m:"k2",rec:false,flag:false},
  {id:18,v:"Mortgage",a:-2200.00,d:"Feb 1",cat:"Housing",m:"p1",rec:true,flag:false},
  {id:19,v:"Paycheck — Employer",a:4250.00,d:"Feb 1",cat:"Income",m:"p1",rec:true,flag:false},
  {id:20,v:"Paycheck — Employer",a:3100.00,d:"Feb 1",cat:"Income",m:"p2",rec:true,flag:false},
];

const SUBS = [
  {id:1,name:"Netflix",a:15.99,next:"Mar 19",on:true},
  {id:2,name:"Spotify Family",a:16.99,next:"Mar 18",on:true},
  {id:3,name:"Adobe CC",a:54.99,next:"Mar 15",on:true},
  {id:4,name:"Amazon Prime",a:14.99,next:"Mar 15",on:true},
  {id:5,name:"Planet Fitness",a:24.99,next:"Mar 14",on:true},
  {id:6,name:"Disney+",a:13.99,next:"Mar 5",on:true},
  {id:7,name:"Hulu",a:17.99,next:"Mar 7",on:true},
  {id:8,name:"ChatGPT Plus",a:20.00,next:"Mar 1",on:true},
  {id:9,name:"Claude Pro",a:20.00,next:"Mar 2",on:true},
  {id:10,name:"Xfinity",a:89.99,next:"Mar 10",on:true},
];

const BILLS = [
  {id:1,name:"Mortgage",a:2200,due:1,cat:"Housing",auto:true},
  {id:2,name:"Car Payment",a:385,due:5,cat:"Transport",auto:true},
  {id:3,name:"State Farm",a:165,due:10,cat:"Insurance",auto:true},
  {id:4,name:"Xfinity",a:89.99,due:10,cat:"Utilities",auto:true},
  {id:5,name:"Electric",a:145,due:15,cat:"Utilities",auto:false},
  {id:6,name:"Water",a:65,due:20,cat:"Utilities",auto:false},
  {id:7,name:"Phone (Family)",a:180,due:22,cat:"Utilities",auto:true},
];

const CATS = [
  {n:"Housing",b:2200,s:2200,c:"#6366f1"},
  {n:"Groceries",b:600,s:427,c:"#22c55e"},
  {n:"Transport",b:500,s:437,c:"#f59e0b"},
  {n:"Dining",b:300,s:190,c:"#ef4444"},
  {n:"Entertainment",b:300,s:270,c:"#8b5cf6"},
  {n:"Shopping",b:400,s:257,c:"#ec4899"},
  {n:"Utilities",b:500,s:390,c:"#06b6d4"},
  {n:"Insurance",b:165,s:165,c:"#64748b"},
  {n:"Fitness",b:100,s:25,c:"#10b981"},
];

const NOTIF = [
  {id:1,ty:"critical",t:"Restricted purchase detected",d:"Mason — $9.99 charge from a flagged 18+ merchant.",time:"2h ago",read:false},
  {id:2,ty:"warning",t:"Budget alert — Mason",d:"93% of monthly budget used ($187 of $200) with 10 days left.",time:"5h ago",read:false},
  {id:3,ty:"info",t:"Unused subscription",d:"Disney+ hasn't been used in 45 days. Cancel to save $13.99/mo.",time:"1d ago",read:false},
  {id:4,ty:"info",t:"Bill reminder",d:"Electric bill (~$145) due Feb 25. Not on autopay.",time:"1d ago",read:true},
  {id:5,ty:"info",t:"Spending insight",d:"Dining spending up 34% this week vs. 4-week average.",time:"2d ago",read:true},
];

/* ═══════════════════════════════════════════════════════════
   SHARED COMPONENTS
   ═══════════════════════════════════════════════════════════ */
const Ring = ({pct,sz=120,sw=10,col="#6366f1",trk,children}) => {
  const r=(sz-sw)/2, c=2*Math.PI*r, off=c-(Math.min(pct,100)/100)*c;
  return (
    <div style={{position:"relative",width:sz,height:sz}}>
      <svg width={sz} height={sz} style={{transform:"rotate(-90deg)"}}>
        <circle cx={sz/2} cy={sz/2} r={r} fill="none" stroke={trk} strokeWidth={sw}/>
        <circle cx={sz/2} cy={sz/2} r={r} fill="none" stroke={pct>100?"#ef4444":col} strokeWidth={sw}
          strokeDasharray={c} strokeDashoffset={off} strokeLinecap="round"
          style={{transition:"stroke-dashoffset 0.8s cubic-bezier(0.4,0,0.2,1)"}}/>
      </svg>
      <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column"}}>{children}</div>
    </div>
  );
};

const Cd = ({t,children,style,onClick,hover}) => {
  const [h,setH]=useState(false);
  return (
    <div onClick={onClick} onMouseEnter={()=>hover&&setH(true)} onMouseLeave={()=>hover&&setH(false)}
      style={{background:h?t.cardH:t.card,border:`1px solid ${t.bdr}`,borderRadius:14,boxShadow:t.sh,
        transition:"all 0.2s",cursor:onClick?"pointer":"default",transform:h?"translateY(-1px)":"none",...style}}>
      {children}
    </div>
  );
};

const Bar = ({t,label,spent,budget,color}) => {
  const p=Math.min((spent/budget)*100,100), over=spent>budget;
  return (
    <div style={{marginBottom:14}}>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:5,fontSize:13}}>
        <span style={{color:t.tx,fontWeight:500}}>{label}</span>
        <span style={{color:over?t.er:t.tx3,fontFamily:"'IBM Plex Mono',monospace",fontSize:12}}>
          ${spent.toLocaleString()} / ${budget.toLocaleString()}
        </span>
      </div>
      <div style={{height:6,background:t.ring,borderRadius:3,overflow:"hidden"}}>
        <div style={{height:"100%",width:`${p}%`,borderRadius:3,background:over?t.er:color,transition:"width 0.8s cubic-bezier(0.4,0,0.2,1)"}}/>
      </div>
    </div>
  );
};

const Hdr = ({t,title,sub,onBack,right}) => (
  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:24}}>
    <div>
      {onBack && <button onClick={onBack} style={{background:"none",border:"none",color:t.ac,fontSize:13,cursor:"pointer",
        marginBottom:8,display:"flex",alignItems:"center",gap:4,padding:0,fontWeight:500}}>
        <I n="back" s={14} c={t.ac}/> Back
      </button>}
      <h2 style={{fontSize:22,fontWeight:700,color:t.tx,margin:0,letterSpacing:"-0.02em"}}>{title}</h2>
      {sub && <p style={{color:t.tx3,fontSize:13,margin:"4px 0 0"}}>{sub}</p>}
    </div>
    {right}
  </div>
);

const mono = "'IBM Plex Mono',monospace";
const label = (t) => ({fontSize:11,fontWeight:600,color:t.tx3,textTransform:"uppercase",letterSpacing:"0.08em"});

/* ═══════════════════════════════════════════════════════════
   ONBOARDING
   ═══════════════════════════════════════════════════════════ */
const STEPS = [
  {q:"How would you describe your household?",opts:[
    {l:"Family with kids",v:"family",i:"users"},{l:"Couple",v:"couple",i:"users"},{l:"Just me",v:"individual",i:"user"},
  ]},
  {q:"What's your combined monthly income?",opts:[
    {l:"Under $3,000",v:"u3k",i:"dollar"},{l:"$3K – $6K",v:"3-6k",i:"dollar"},{l:"$6K – $10K",v:"6-10k",i:"dollar"},{l:"Over $10K",v:"10k+",i:"dollar"},
  ]},
  {q:"What's your biggest financial challenge?",opts:[
    {l:"Too many subscriptions",v:"subs",i:"loop"},{l:"No spending visibility",v:"track",i:"eye"},
    {l:"Kids overspending",v:"kids",i:"shield"},{l:"Paycheck to paycheck",v:"pay",i:"cal"},
  ]},
  {q:"How do you want to set budgets?",opts:[
    {l:"App recommends for me",v:"auto",i:"zap"},{l:"I'll set my own",v:"manual",i:"gear"},{l:"Start with recs, adjust later",v:"hybrid",i:"up"},
  ]},
  {q:"What matters most to you?",opts:[
    {l:"Saving more",v:"save",i:"up"},{l:"Controlling family spending",v:"control",i:"shield"},
    {l:"Understanding finances",v:"understand",i:"bar"},{l:"Paying off debt",v:"debt",i:"dollar"},
  ]},
];

function Onboard({t,onDone}) {
  const [step,setStep]=useState(0);
  const [ans,setAns]=useState({});
  const tot=STEPS.length+1;

  if (step===STEPS.length) return (
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:24}}>
      <div style={{maxWidth:420,width:"100%",textAlign:"center"}}>
        <div style={{width:64,height:64,borderRadius:16,background:t.acL,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 24px"}}>
          <I n="bld" s={28} c={t.ac}/>
        </div>
        <h2 style={{fontSize:24,fontWeight:700,color:t.tx,marginBottom:8,letterSpacing:"-0.02em"}}>Connect your bank</h2>
        <p style={{color:t.tx2,fontSize:14,lineHeight:1.6,marginBottom:32}}>
          Securely link via Plaid. Credentials are encrypted and never stored.
        </p>
        <div style={{display:"flex",flexDirection:"column",gap:10,marginBottom:28}}>
          {["Chase","Bank of America","Wells Fargo","Capital One","Search all banks..."].map(b=>(
            <button key={b} onClick={()=>onDone(ans)} style={{
              padding:"14px 18px",borderRadius:12,border:`1px solid ${t.bdr}`,background:t.card,
              color:t.tx,fontSize:14,cursor:"pointer",textAlign:"left",display:"flex",alignItems:"center",gap:12,fontWeight:500,
            }}>
              <div style={{width:32,height:32,borderRadius:8,background:t.acL,display:"flex",alignItems:"center",justifyContent:"center"}}>
                <I n="bld" s={16} c={t.ac}/>
              </div>
              {b}
            </button>
          ))}
        </div>
        <button onClick={()=>onDone(ans)} style={{background:"none",border:"none",color:t.tx3,fontSize:13,cursor:"pointer"}}>
          Skip — use demo data
        </button>
      </div>
    </div>
  );

  const s=STEPS[step];
  return (
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:24}}>
      <div style={{maxWidth:420,width:"100%"}}>
        <div style={{display:"flex",gap:3,marginBottom:40}}>
          {Array.from({length:tot}).map((_,i)=>(
            <div key={i} style={{flex:1,height:2,borderRadius:1,background:i<=step?t.ac:t.ring,transition:"background 0.3s"}}/>
          ))}
        </div>
        <p style={{...label(t),marginBottom:8}}>Step {step+1} of {tot}</p>
        <h2 style={{fontSize:24,fontWeight:700,color:t.tx,marginBottom:28,letterSpacing:"-0.02em"}}>{s.q}</h2>
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          {s.opts.map(o=>{
            const sel=ans[step]===o.v;
            return (
              <button key={o.v} onClick={()=>{setAns(p=>({...p,[step]:o.v}));setTimeout(()=>setStep(x=>x+1),200);}}
                style={{
                  padding:"16px 18px",borderRadius:12,textAlign:"left",cursor:"pointer",
                  border:sel?`2px solid ${t.ac}`:`1px solid ${t.bdr}`,
                  background:sel?t.acL:t.card,color:t.tx,fontSize:15,fontWeight:500,
                  display:"flex",alignItems:"center",gap:14,transition:"all 0.15s",
                }}>
                <div style={{width:36,height:36,borderRadius:10,background:sel?t.ac:t.acL,
                  display:"flex",alignItems:"center",justifyContent:"center",transition:"all 0.15s"}}>
                  <I n={o.i} s={18} c={sel?"#fff":t.ac}/>
                </div>
                {o.l}
              </button>
            );
          })}
        </div>
        {step>0 && <button onClick={()=>setStep(x=>x-1)} style={{marginTop:20,background:"none",border:"none",color:t.tx3,fontSize:13,cursor:"pointer",fontWeight:500}}>Back</button>}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   DASHBOARD
   ═══════════════════════════════════════════════════════════ */
function Dash({t,mode,members,onNav}) {
  const spent=members.reduce((s,m)=>s+m.spent,0);
  const budget=members.reduce((s,m)=>s+m.budget,0);
  const rem=budget-spent;
  const pct=Math.round((spent/budget)*100);
  const unread=NOTIF.filter(n=>!n.read).length;
  const crit=NOTIF.find(n=>n.ty==="critical"&&!n.read);

  return (
    <div style={{padding:"20px 20px 0",maxWidth:600,margin:"0 auto"}}>
      {/* Header */}
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24}}>
        <div>
          <h1 style={{fontSize:22,fontWeight:700,color:t.tx,margin:0,letterSpacing:"-0.02em"}}>
            {mode==="family"?"Family":mode==="couple"?"Shared":"Personal"} Budget
          </h1>
          <p style={{color:t.tx3,fontSize:13,margin:"2px 0 0"}}>February 2026</p>
        </div>
        <button onClick={()=>onNav("notif")} style={{
          position:"relative",width:40,height:40,borderRadius:10,background:t.card,
          border:`1px solid ${t.bdr}`,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",
        }}>
          <I n="bell" s={18} c={t.tx2}/>
          {unread>0 && <span style={{
            position:"absolute",top:-4,right:-4,minWidth:18,height:18,borderRadius:9,
            background:t.er,color:"#fff",fontSize:10,fontWeight:700,
            display:"flex",alignItems:"center",justifyContent:"center",padding:"0 4px",
          }}>{unread}</span>}
        </button>
      </div>

      {/* Critical Alert */}
      {crit && (
        <Cd t={t} onClick={()=>onNav("notif")} hover style={{padding:"14px 16px",marginBottom:16,background:t.erL,borderColor:t.erB}}>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <div style={{width:36,height:36,borderRadius:10,background:t.erL,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
              <I n="shield" s={18} c={t.er}/>
            </div>
            <div>
              <div style={{fontSize:13,fontWeight:600,color:t.er}}>{crit.t}</div>
              <div style={{fontSize:12,color:t.tx2,marginTop:2}}>{crit.d}</div>
            </div>
          </div>
        </Cd>
      )}

      {/* Overview */}
      <Cd t={t} style={{padding:"24px 20px",marginBottom:16}}>
        <div style={{display:"flex",alignItems:"center",gap:28}}>
          <Ring pct={pct} sz={120} sw={10} col={t.ac} trk={t.ring}>
            <span style={{fontSize:26,fontWeight:800,color:t.tx,fontFamily:mono}}>{pct}%</span>
            <span style={{fontSize:10,color:t.tx3,fontWeight:500}}>used</span>
          </Ring>
          <div style={{flex:1}}>
            {[
              {l:"Spent",v:`$${spent.toLocaleString()}`,c:t.tx},
              {l:"Budget",v:`$${budget.toLocaleString()}`,c:t.tx2},
              {l:"Remaining",v:`$${rem.toLocaleString()}`,c:rem>0?t.ok:t.er},
            ].map(r=>(
              <div key={r.l} style={{marginBottom:12}}>
                <div style={{fontSize:10,fontWeight:600,color:t.tx3,textTransform:"uppercase",letterSpacing:"0.1em"}}>{r.l}</div>
                <div style={{fontSize:18,fontWeight:700,color:r.c,fontFamily:mono}}>{r.v}</div>
              </div>
            ))}
          </div>
        </div>
      </Cd>

      {/* Members */}
      {members.length>1 && (
        <div style={{marginBottom:16}}>
          <div style={{...label(t),marginBottom:10}}>{mode==="family"?"Family Members":"Partners"}</div>
          <div style={{display:"flex",gap:10,overflowX:"auto",paddingBottom:4}}>
            {members.map(m=>{
              const mp=Math.round((m.spent/m.budget)*100), over=mp>90;
              return (
                <Cd key={m.id} t={t} hover style={{padding:"16px 14px",minWidth:130,textAlign:"center"}}>
                  <div style={{
                    width:40,height:40,borderRadius:12,margin:"0 auto 10px",
                    background:over?t.erL:t.acL,display:"flex",alignItems:"center",justifyContent:"center",
                    fontSize:14,fontWeight:700,color:over?t.er:t.ac,
                  }}>{m.init}</div>
                  <div style={{fontSize:14,fontWeight:600,color:t.tx}}>{m.name}</div>
                  <div style={{fontSize:11,color:t.tx3,marginBottom:10}}>{m.role}</div>
                  <div style={{height:4,background:t.ring,borderRadius:2,overflow:"hidden",marginBottom:6}}>
                    <div style={{height:"100%",width:`${Math.min(mp,100)}%`,borderRadius:2,background:over?t.er:t.ac,transition:"width 0.6s ease"}}/>
                  </div>
                  <div style={{fontSize:11,color:over?t.er:t.tx3,fontFamily:mono}}>{mp}% · ${m.spent.toLocaleString()}</div>
                </Cd>
              );
            })}
          </div>
        </div>
      )}

      {/* Categories */}
      <Cd t={t} style={{padding:"18px 18px 6px",marginBottom:16}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
          <span style={label(t)}>Budget Categories</span>
          <button style={{background:"none",border:"none",color:t.ac,fontSize:12,cursor:"pointer",fontWeight:600}}>Edit</button>
        </div>
        {CATS.map(c=><Bar key={c.n} t={t} label={c.n} spent={c.s} budget={c.b} color={c.c}/>)}
      </Cd>

      {/* Quick Actions */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:16}}>
        {[
          {l:"Subscriptions",s:`${SUBS.length} active`,i:"loop",nav:"subs"},
          {l:"Recurring Bills",s:`${BILLS.length} bills`,i:"list",nav:"bills"},
          {l:"Transactions",s:"View activity",i:"card",nav:"txns"},
          {l:"Insights",s:"Weekly report",i:"bar",nav:"insights"},
        ].map(a=>(
          <Cd key={a.l} t={t} hover onClick={()=>onNav(a.nav)} style={{padding:16}}>
            <div style={{width:34,height:34,borderRadius:9,background:t.acL,display:"flex",alignItems:"center",justifyContent:"center",marginBottom:10}}>
              <I n={a.i} s={17} c={t.ac}/>
            </div>
            <div style={{fontSize:13,fontWeight:600,color:t.tx}}>{a.l}</div>
            <div style={{fontSize:11,color:t.tx3,marginTop:2}}>{a.s}</div>
          </Cd>
        ))}
      </div>

      {/* Recent */}
      <div style={{marginBottom:20}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
          <span style={label(t)}>Recent Activity</span>
          <button onClick={()=>onNav("txns")} style={{background:"none",border:"none",color:t.ac,fontSize:12,cursor:"pointer",fontWeight:600}}>See all</button>
        </div>
        {TXN.filter(x=>x.a<0).slice(0,5).map(tx=>(
          <div key={tx.id} style={{
            display:"flex",justifyContent:"space-between",alignItems:"center",
            padding:"12px 14px",borderRadius:10,marginBottom:6,
            background:tx.flag?t.erL:t.card,border:`1px solid ${tx.flag?t.erB:t.bdrS}`,
          }}>
            <div>
              <div style={{fontSize:13,fontWeight:500,color:tx.flag?t.er:t.tx,display:"flex",alignItems:"center",gap:6}}>
                {tx.v}
                {tx.flag && <I n="shield" s={13} c={t.er}/>}
                {tx.rec && <span style={{fontSize:9,color:t.acT,fontWeight:700,background:t.acL,padding:"1px 5px",borderRadius:4}}>REC</span>}
              </div>
              <div style={{fontSize:11,color:t.tx3,marginTop:2}}>
                {members.find(m=>m.id===tx.m)?.name} · {tx.cat} · {tx.d}
              </div>
            </div>
            <span style={{fontSize:14,fontWeight:600,color:tx.flag?t.er:t.tx,fontFamily:mono}}>-${Math.abs(tx.a).toFixed(2)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   SUBSCRIPTIONS
   ═══════════════════════════════════════════════════════════ */
function SubsScreen({t,onBack}) {
  const [subs,setSubs]=useState(SUBS);
  const mo=subs.filter(s=>s.on).reduce((a,x)=>a+x.a,0);
  return (
    <div style={{padding:"20px 20px 0",maxWidth:600,margin:"0 auto"}}>
      <Hdr t={t} title="Subscriptions" sub="Detected recurring charges" onBack={onBack}/>
      <div style={{display:"flex",gap:10,marginBottom:24}}>
        <Cd t={t} style={{flex:1,padding:16,background:t.acL,borderColor:"transparent"}}>
          <div style={{fontSize:10,fontWeight:600,color:t.acT,textTransform:"uppercase",letterSpacing:"0.1em"}}>Monthly</div>
          <div style={{fontSize:22,fontWeight:700,color:t.tx,fontFamily:mono}}>${mo.toFixed(2)}</div>
        </Cd>
        <Cd t={t} style={{flex:1,padding:16,background:t.erL,borderColor:"transparent"}}>
          <div style={{fontSize:10,fontWeight:600,color:t.er,textTransform:"uppercase",letterSpacing:"0.1em"}}>Yearly</div>
          <div style={{fontSize:22,fontWeight:700,color:t.tx,fontFamily:mono}}>${(mo*12).toFixed(0)}</div>
        </Cd>
      </div>
      {subs.map(sub=>(
        <div key={sub.id} style={{
          display:"flex",justifyContent:"space-between",alignItems:"center",
          padding:"14px 16px",borderRadius:12,marginBottom:8,
          background:sub.on?t.card:t.bg2,border:`1px solid ${t.bdr}`,opacity:sub.on?1:0.5,
        }}>
          <div>
            <div style={{fontSize:14,fontWeight:600,color:t.tx}}>{sub.name}</div>
            <div style={{fontSize:11,color:t.tx3}}>Next: {sub.next}</div>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <span style={{fontSize:14,fontWeight:600,color:t.tx,fontFamily:mono}}>${sub.a}</span>
            {sub.on ? (
              <button onClick={()=>setSubs(p=>p.map(s=>s.id===sub.id?{...s,on:false}:s))}
                style={{padding:"5px 12px",borderRadius:6,border:`1px solid ${t.erB}`,
                  background:t.erL,color:t.er,fontSize:11,cursor:"pointer",fontWeight:600}}>Cancel</button>
            ) : (
              <span style={{fontSize:11,color:t.ok,fontWeight:600}}>Cancelled</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   BILLS
   ═══════════════════════════════════════════════════════════ */
function BillsScreen({t,onBack}) {
  const total=BILLS.reduce((s,b)=>s+b.a,0);
  return (
    <div style={{padding:"20px 20px 0",maxWidth:600,margin:"0 auto"}}>
      <Hdr t={t} title="Recurring Bills" sub="Auto-detected from transactions" onBack={onBack}/>
      <Cd t={t} style={{padding:16,marginBottom:20,background:t.okL,borderColor:"transparent"}}>
        <div style={{fontSize:10,fontWeight:600,color:t.ok,textTransform:"uppercase",letterSpacing:"0.1em"}}>Total Monthly Bills</div>
        <div style={{fontSize:26,fontWeight:700,color:t.tx,fontFamily:mono}}>${total.toLocaleString()}</div>
      </Cd>
      <div style={{marginBottom:20}}>
        <div style={{...label(t),marginBottom:10}}>Due Dates</div>
        <div style={{display:"flex",flexWrap:"wrap",gap:5}}>
          {Array.from({length:28},(_,i)=>{
            const day=i+1, bill=BILLS.find(b=>b.due===day);
            return (
              <div key={day} title={bill?`${bill.name}: $${bill.a}`:""} style={{
                width:40,height:40,borderRadius:8,display:"flex",flexDirection:"column",
                alignItems:"center",justifyContent:"center",fontSize:12,
                background:bill?t.acL:t.card,border:`1px solid ${bill?t.ac:t.bdrS}`,
                color:bill?t.ac:t.tx3,fontWeight:bill?700:400,
              }}>
                {day}
                {bill && <div style={{width:4,height:4,borderRadius:2,background:t.ac,marginTop:2}}/>}
              </div>
            );
          })}
        </div>
      </div>
      {BILLS.sort((a,b)=>a.due-b.due).map(b=>(
        <div key={b.id} style={{
          display:"flex",justifyContent:"space-between",alignItems:"center",
          padding:"14px 16px",borderRadius:12,marginBottom:8,background:t.card,border:`1px solid ${t.bdr}`,
        }}>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <div style={{width:38,height:38,borderRadius:8,display:"flex",flexDirection:"column",
              alignItems:"center",justifyContent:"center",background:t.acL,fontSize:14,fontWeight:700,color:t.ac,lineHeight:1}}>
              <span style={{fontSize:8,color:t.tx3,fontWeight:600}}>DUE</span>{b.due}
            </div>
            <div>
              <div style={{fontSize:14,fontWeight:600,color:t.tx}}>{b.name}</div>
              <div style={{fontSize:11,color:t.tx3}}>
                {b.cat} · {b.auto?<span style={{color:t.ok}}>Autopay</span>:<span style={{color:t.wn}}>Manual</span>}
              </div>
            </div>
          </div>
          <span style={{fontSize:15,fontWeight:700,color:t.tx,fontFamily:mono}}>${b.a.toFixed(2)}</span>
        </div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   TRANSACTIONS
   ═══════════════════════════════════════════════════════════ */
function TxnScreen({t,members,onBack}) {
  const [f,setF]=useState("all");
  const filtered=f==="all"?TXN:TXN.filter(x=>x.m===f);
  return (
    <div style={{padding:"20px 20px 0",maxWidth:600,margin:"0 auto"}}>
      <Hdr t={t} title="Transactions" sub="All account activity" onBack={onBack}/>
      <div style={{display:"flex",gap:6,marginBottom:20,overflowX:"auto"}}>
        {[{id:"all",name:"All"},...members].map(m=>(
          <button key={m.id} onClick={()=>setF(m.id)} style={{
            padding:"7px 14px",borderRadius:8,border:"none",cursor:"pointer",fontSize:12,fontWeight:600,whiteSpace:"nowrap",
            background:f===m.id?t.ac:t.card,color:f===m.id?"#fff":t.tx2,
          }}>{m.name}</button>
        ))}
      </div>
      {filtered.map(tx=>(
        <div key={tx.id} style={{
          display:"flex",justifyContent:"space-between",alignItems:"center",
          padding:"12px 14px",borderRadius:10,marginBottom:6,
          background:tx.flag?t.erL:t.card,border:`1px solid ${tx.flag?t.erB:t.bdrS}`,
        }}>
          <div>
            <div style={{fontSize:13,fontWeight:500,color:tx.flag?t.er:tx.a>0?t.ok:t.tx,display:"flex",alignItems:"center",gap:6}}>
              {tx.v}
              {tx.flag && <I n="shield" s={13} c={t.er}/>}
              {tx.rec && <span style={{fontSize:9,color:t.acT,fontWeight:700,background:t.acL,padding:"1px 4px",borderRadius:3}}>REC</span>}
            </div>
            <div style={{fontSize:11,color:t.tx3,marginTop:2}}>
              {members.find(m=>m.id===tx.m)?.name} · {tx.cat} · {tx.d}
            </div>
          </div>
          <span style={{fontSize:13,fontWeight:600,fontFamily:mono,color:tx.a>0?t.ok:tx.flag?t.er:t.tx}}>
            {tx.a>0?"+":"-"}${Math.abs(tx.a).toFixed(2)}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   NOTIFICATIONS
   ═══════════════════════════════════════════════════════════ */
function NotifScreen({t,onBack}) {
  return (
    <div style={{padding:"20px 20px 0",maxWidth:600,margin:"0 auto"}}>
      <Hdr t={t} title="Notifications" sub="Alerts and insights" onBack={onBack}/>
      {NOTIF.map(n=>(
        <div key={n.id} style={{
          padding:"14px 16px",borderRadius:12,marginBottom:8,
          background:n.ty==="critical"?t.erL:n.ty==="warning"?t.wnL:t.card,
          border:`1px solid ${n.ty==="critical"?t.erB:n.ty==="warning"?"rgba(245,158,11,0.15)":t.bdr}`,
          opacity:n.read?0.6:1,
        }}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
            <div style={{display:"flex",gap:12,alignItems:"flex-start"}}>
              <div style={{
                width:32,height:32,borderRadius:8,flexShrink:0,marginTop:2,
                background:n.ty==="critical"?t.erL:n.ty==="warning"?t.wnL:t.acL,
                display:"flex",alignItems:"center",justifyContent:"center",
              }}>
                <I n={n.ty==="critical"?"shield":n.ty==="warning"?"warn":"zap"} s={15}
                  c={n.ty==="critical"?t.er:n.ty==="warning"?t.wn:t.ac}/>
              </div>
              <div>
                <div style={{fontSize:13,fontWeight:600,color:n.ty==="critical"?t.er:n.ty==="warning"?t.wn:t.tx}}>{n.t}</div>
                <div style={{fontSize:12,color:t.tx2,marginTop:3,lineHeight:1.5}}>{n.d}</div>
                <div style={{fontSize:10,color:t.tx3,marginTop:6}}>{n.time}</div>
              </div>
            </div>
            {!n.read && <div style={{width:6,height:6,borderRadius:3,background:t.ac,flexShrink:0,marginTop:8}}/>}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   INSIGHTS
   ═══════════════════════════════════════════════════════════ */
function InsightsScreen({t,onBack}) {
  const data=[320,180,410,95,265,520,190];
  const max=Math.max(...data);
  const days=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  const insights = [
    {i:"up",t:"Save $44.98/mo on streaming",d:"Disney+ unused 45 days. Bundle Disney+ and Hulu to save $9.99 more."},
    {i:"bar",t:"Dining spending trending up",d:"Up 34% vs. last month. $124 on Uber Eats alone — consider meal prepping."},
    {i:"dollar",t:"Savings goal on track",d:"Projected $1,220 remaining at month end, above your $1,000 target."},
    {i:"shield",t:"Parental note",d:"Mason approaching budget limit. Consider a check-in before next week."},
  ];
  return (
    <div style={{padding:"20px 20px 0",maxWidth:600,margin:"0 auto"}}>
      <Hdr t={t} title="Insights" sub="Weekly spending analysis" onBack={onBack}/>
      <Cd t={t} style={{padding:"20px 18px",marginBottom:20}}>
        <div style={{...label(t),marginBottom:16}}>Daily Spending</div>
        <div style={{display:"flex",alignItems:"flex-end",gap:6,height:130}}>
          {data.map((v,i)=>(
            <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
              <span style={{fontSize:9,color:t.tx3,fontFamily:mono}}>${v}</span>
              <div style={{
                width:"100%",borderRadius:4,minHeight:4,height:`${(v/max)*100}%`,
                background:v>400?t.er:t.ac,transition:"height 0.5s ease",
              }}/>
              <span style={{fontSize:10,color:t.tx3,fontWeight:500}}>{days[i]}</span>
            </div>
          ))}
        </div>
      </Cd>
      <div style={{...label(t),marginBottom:10}}>Smart Insights</div>
      {insights.map((ins,idx)=>(
        <Cd key={idx} t={t} style={{padding:"14px 16px",marginBottom:8}}>
          <div style={{display:"flex",gap:12,alignItems:"flex-start"}}>
            <div style={{width:32,height:32,borderRadius:8,background:t.acL,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:2}}>
              <I n={ins.i} s={15} c={t.ac}/>
            </div>
            <div>
              <div style={{fontSize:13,fontWeight:600,color:t.tx}}>{ins.t}</div>
              <div style={{fontSize:12,color:t.tx2,marginTop:3,lineHeight:1.5}}>{ins.d}</div>
            </div>
          </div>
        </Cd>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   MAIN APP
   ═══════════════════════════════════════════════════════════ */
export default function BudgetApp() {
  const [theme,setTheme]=useState("dark");
  const [boarded,setBoarded]=useState(false);
  const [mode,setMode]=useState("family");
  const [view,setView]=useState("dash");
  const t=T[theme];
  const members=MEMBERS[mode];

  const navItems = [
    {v:"dash",i:"home",l:"Home"},
    {v:"txns",i:"card",l:"Activity"},
    {v:"subs",i:"loop",l:"Subs"},
    {v:"bills",i:"list",l:"Bills"},
    {v:"insights",i:"bar",l:"Insights"},
  ];

  const onNav = useCallback((v) => setView(v), []);

  if (!boarded) return (
    <div style={{background:t.bg,minHeight:"100vh",color:t.tx,fontFamily:"'Inter',-apple-system,system-ui,sans-serif"}}>
      <Onboard t={t} onDone={(ans)=>{setMode(ans[0]||"family");setBoarded(true);}}/>
    </div>
  );

  return (
    <div style={{background:t.bg,minHeight:"100vh",color:t.tx,fontFamily:"'Inter',-apple-system,system-ui,sans-serif",paddingBottom:80}}>
      {/* Top Bar — Mode Tabs + Theme Toggle */}
      <div style={{
        position:"sticky",top:0,zIndex:50,backdropFilter:"blur(20px)",
        background:t.nav,borderBottom:`1px solid ${t.bdr}`,
      }}>
        <div style={{maxWidth:600,margin:"0 auto",padding:"10px 20px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          {/* Mode Switcher */}
          <div style={{display:"flex",background:t.bg2,borderRadius:10,padding:3,gap:2}}>
            {[
              {v:"family",l:"Family"},
              {v:"couple",l:"Couple"},
              {v:"individual",l:"Solo"},
            ].map(m=>(
              <button key={m.v} onClick={()=>{setMode(m.v);setView("dash");}}
                style={{
                  padding:"7px 14px",borderRadius:8,border:"none",cursor:"pointer",
                  fontSize:12,fontWeight:600,transition:"all 0.2s",
                  background:mode===m.v?t.ac:"transparent",
                  color:mode===m.v?"#fff":t.tx3,
                }}>{m.l}</button>
            ))}
          </div>
          {/* Theme Toggle */}
          <button onClick={()=>setTheme(p=>p==="dark"?"light":"dark")}
            style={{
              width:38,height:38,borderRadius:10,border:`1px solid ${t.bdr}`,
              background:t.card,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",
            }}>
            <I n={theme==="dark"?"sun":"moon"} s={16} c={t.tx2}/>
          </button>
        </div>
      </div>

      {/* Content */}
      {view==="dash" && <Dash t={t} mode={mode} members={members} onNav={onNav}/>}
      {view==="subs" && <SubsScreen t={t} onBack={()=>setView("dash")}/>}
      {view==="bills" && <BillsScreen t={t} onBack={()=>setView("dash")}/>}
      {view==="txns" && <TxnScreen t={t} members={members} onBack={()=>setView("dash")}/>}
      {view==="notif" && <NotifScreen t={t} onBack={()=>setView("dash")}/>}
      {view==="insights" && <InsightsScreen t={t} onBack={()=>setView("dash")}/>}

      {/* Bottom Nav */}
      <div style={{
        position:"fixed",bottom:0,left:0,right:0,zIndex:50,
        backdropFilter:"blur(20px)",background:t.nav,
        borderTop:`1px solid ${t.bdr}`,
      }}>
        <div style={{maxWidth:600,margin:"0 auto",display:"flex",padding:"6px 8px 10px"}}>
          {navItems.map(nav=>(
            <button key={nav.v} onClick={()=>setView(nav.v)}
              style={{
                flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3,
                background:"none",border:"none",cursor:"pointer",padding:"8px 0",
              }}>
              <I n={nav.i} s={20} c={view===nav.v?t.ac:t.tx3}/>
              <span style={{fontSize:10,fontWeight:600,color:view===nav.v?t.ac:t.tx3}}>{nav.l}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
