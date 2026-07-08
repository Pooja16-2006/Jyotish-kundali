import { useMemo, useState, useEffect, useRef } from "react";


// ─── Cheiro numerology ───────────────────────────────────────────────────────
const cheiroValues = {
  a:1,i:1,j:1,q:1,y:1, b:2,k:2,r:2, c:3,g:3,l:3,s:3,
  d:4,m:4,t:4, e:5,h:5,n:5,x:5, u:6,v:6,w:6, o:7,z:7, f:8,p:8,
};
function reduceNumber(n) {
  let t = Number(n) || 0;
  while (t > 9) t = String(t).split("").reduce((s, d) => s + Number(d), 0);
  return t;
}
function getNumbers({ name, dob }) {
  if (!dob) return { mulank: 0, bhagyank: 0, namank: 0 };
  const date  = new Date(`${dob}T00:00:00`);
  const digits = dob.replace(/\D/g, "");
  const nameTotal = name.toLowerCase().replace(/[^a-z]/g,"").split("")
    .reduce((s, l) => s + (cheiroValues[l] || 0), 0);
  return {
    mulank:   reduceNumber(date.getDate()),
    bhagyank: reduceNumber(digits),
    namank:   reduceNumber(nameTotal),
  };
}

// ─── API call ─────────────────────────────────────────────────────────────────
async function fetchReading(payload) {
  const res  = await fetch("/api/reading", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Unable to generate your reading.");
  return data.reading;
}

// ─── WebGL Starfield ──────────────────────────────────────────────────────────
function StarfieldCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const syncSize = () => {
      const w = canvas.clientWidth || 1280, h = canvas.clientHeight || 720;
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    };
    if (typeof ResizeObserver !== "undefined") new ResizeObserver(syncSize).observe(canvas);
    syncSize();
    const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    if (!gl) return;
    const vs = `attribute vec2 a_position;varying vec2 v_tc;void main(){v_tc=a_position*.5+.5;gl_Position=vec4(a_position,0.,1.);}`;
    const fs = `precision highp float;varying vec2 v_tc;uniform float u_time;uniform vec2 u_res;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){vec2 uv=v_tc;vec3 c=vec3(0.031,0.039,0.094);
float n1=length(uv-vec2(.8,.8));c+=vec3(.36,.42,.75)*exp(-n1*2.5)*.2;
float n2=length(uv-vec2(.2,.2));c+=vec3(.91,.72,.29)*exp(-n2*3.)*.15;
vec2 su=uv*200.;vec2 ip=floor(su);
if(hash(ip)>.995){float b=.5+.5*sin(u_time*2.+hash(ip)*10.);c+=vec3(1.)*b*exp(-length(fract(su)-.5)*10.);}
gl_FragColor=vec4(c,1.);}`;
    const mkShader = (type, src) => { const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);return s; };
    const prog = gl.createProgram();
    gl.attachShader(prog, mkShader(gl.VERTEX_SHADER, vs));
    gl.attachShader(prog, mkShader(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(prog); gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW);
    const pos = gl.getAttribLocation(prog,"a_position");
    gl.enableVertexAttribArray(pos); gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
    const uTime=gl.getUniformLocation(prog,"u_time"), uRes=gl.getUniformLocation(prog,"u_res");
    let raf; const render = t => {
      syncSize(); gl.viewport(0,0,canvas.width,canvas.height);
      if(uTime) gl.uniform1f(uTime,t*.001);
      if(uRes)  gl.uniform2f(uRes,canvas.width,canvas.height);
      gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={ref} style={{display:"block",width:"100%",height:"100%"}} />;
}

// ─── Rotating Mandala SVG ─────────────────────────────────────────────────────
function Mandala() {
  return (
    <div style={{position:"relative",width:"100%",maxWidth:340,aspectRatio:"1",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 2.5rem"}}>
      <div style={{position:"absolute",inset:0,filter:"blur(60px)",background:"radial-gradient(circle,rgba(92,107,192,.22) 0%,rgba(240,192,82,.12) 70%)",borderRadius:"50%"}} />
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"
        style={{width:"100%",height:"100%",filter:"drop-shadow(0 0 28px rgba(186,195,255,.28))",animation:"rotateMandala 60s linear infinite",transformOrigin:"center"}}>
        <circle cx="50" cy="50" r="48" fill="none" stroke="#e8b84b" strokeWidth=".2" opacity=".3"/>
        <circle cx="50" cy="50" r="35" fill="none" stroke="#e8b84b" strokeWidth=".2" opacity=".3"/>
        <circle cx="50" cy="50" r="20" fill="none" stroke="#e8b84b" strokeWidth=".2" opacity=".3"/>
        <g stroke="#e8b84b" strokeWidth=".15">
          <line x1="50" y1="2" x2="50" y2="98"/>
          <line x1="2" y1="50" x2="98" y2="50"/>
          <line x1="14.6" y1="14.6" x2="85.4" y2="85.4"/>
          <line x1="14.6" y1="85.4" x2="85.4" y2="14.6"/>
          {[30,60,120,150].map(r=>(
            <line key={r} x1="50" y1="50" x2="50" y2="2" transform={`rotate(${r} 50 50)`}/>
          ))}
        </g>
        <path d="M50 45 L55 50 L50 55 L45 50 Z" fill="#e8b84b">
          <animate attributeName="opacity" dur="3s" repeatCount="indefinite" values="0.4;1;0.4"/>
        </path>
      </svg>
    </div>
  );
}

// ─── Planet icons map ─────────────────────────────────────────────────────────
const PLANET_META = {
  Sun:     { glyph:"☀", color:"#f0c052", bg:"rgba(240,192,82,.12)" },
  Moon:    { glyph:"☽", color:"#bac3ff", bg:"rgba(186,195,255,.12)" },
  Mars:    { glyph:"♂", color:"#ffb4ab", bg:"rgba(255,180,171,.12)" },
  Mercury: { glyph:"☿", color:"#4db6ac", bg:"rgba(77,182,172,.12)" },
  Jupiter: { glyph:"♃", color:"#cfbcff", bg:"rgba(207,188,255,.12)" },
  Venus:   { glyph:"♀", color:"#f48fb1", bg:"rgba(244,143,177,.12)" },
  Saturn:  { glyph:"♄", color:"#90a4ae", bg:"rgba(144,164,174,.12)" },
  Rahu:    { glyph:"☊", color:"#a5d6a7", bg:"rgba(165,214,167,.12)" },
  Ketu:    { glyph:"☋", color:"#ffcc80", bg:"rgba(255,204,128,.12)" },
};
const PLANETS_ORDER = ["Sun","Moon","Mars","Mercury","Jupiter","Venus","Saturn","Rahu","Ketu"];

// ─── Life Reading Accordion ───────────────────────────────────────────────────
const READING_SECTIONS = [
  { key:"currentYearReading", label:"Current Year Forecast", icon:"☀" },
  { key:"loveLine",           label:"Love & Relationships",  icon:"♀" },
  { key:"careerLine",         label:"Career & Wealth",       icon:"♃" },
  { key:"healthLine",         label:"Health",                icon:"♥" },
  { key:"spiritualLine",      label:"Spiritual Path",        icon:"🕉" },
];
function Accordion({ reading }) {
  const [open, setOpen] = useState(0);
  return (
    <div style={{display:"flex",flexDirection:"column",gap:8}}>
      {READING_SECTIONS.map((s,i) => (
        <div key={s.key} style={{
          background: open===i ? "rgba(240,192,82,.07)" : "rgba(255,255,255,.03)",
          backdropFilter:"blur(12px)", border: open===i ? "1px solid rgba(240,192,82,.25)" : "1px solid rgba(255,255,255,.07)",
          borderRadius:12, overflow:"hidden", transition:"all .25s",
          borderLeft: open===i ? "4px solid #f0c052" : "4px solid transparent",
        }}>
          <button onClick={()=>setOpen(i)} style={{width:"100%",background:"none",border:"none",cursor:"pointer",padding:"14px 16px",display:"flex",justifyContent:"space-between",alignItems:"center",color:"#e1e1f6"}}>
            <span style={{display:"flex",alignItems:"center",gap:10,fontWeight:600}}>
              <span style={{color:"#f0c052",fontSize:16}}>{s.icon}</span>{s.label}
            </span>
            <span style={{fontSize:18,color:"#8f909d",transform:open===i?"rotate(180deg)":"rotate(0deg)",transition:"transform .25s"}}>⌄</span>
          </button>
          {open===i && (
            <div style={{padding:"0 16px 16px",color:"#c6c5d3",lineHeight:1.7,fontSize:15}}>
              {reading[s.key] || "Reading not available."}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ─── Landing Page ─────────────────────────────────────────────────────────────
function LandingPage({ form, onChange, onSubmit, numbers, loading, error }) {
  return (
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"96px 24px 80px",textAlign:"center",position:"relative",zIndex:10}}>
      {/* Star ornament */}
      <div style={{marginBottom:20,animation:"pulse 2s infinite",fontSize:22,color:"#f0c052"}}>✦</div>

      {/* Headline */}
      <div style={{maxWidth:640,marginBottom:48}}>
        <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(28px,5vw,42px)",fontWeight:700,color:"#e1e1f6",marginBottom:14,lineHeight:1.2}}>
          Discover your cosmic blueprint
        </h1>
        <p style={{fontFamily:"Inter,sans-serif",fontSize:16,color:"#c6c5d3",maxWidth:480,margin:"0 auto",lineHeight:1.7}}>
          Your complete Vedic astrology reading — planetary positions, numerology, and profound life insights calculated from ancient scriptures.
        </p>
      </div>

      {/* Mandala */}
      <Mandala />

      {/* Glass form card */}
      <div style={{
        background:"rgba(15,17,40,.45)", backdropFilter:"blur(14px)",
        border:"1px solid rgba(255,255,255,.09)", borderRadius:16,
        padding:"32px 28px", width:"100%", maxWidth:520, boxShadow:"0 8px 40px rgba(0,0,0,.4)",
        position:"relative",
      }}>
        <form onSubmit={onSubmit} style={{display:"flex",flexDirection:"column",gap:22,textAlign:"left"}}>
          {/* Name */}
          <label style={{display:"flex",flexDirection:"column",gap:6}}>
            <span style={labelStyle}>Full Name</span>
            <input name="name" value={form.name} onChange={onChange}
              placeholder="Priya Sharma" autoComplete="name"
              style={inputStyle} onFocus={e=>e.target.style.borderColor="#f0c052"} onBlur={e=>e.target.style.borderColor="rgba(240,192,82,.3)"}/>
          </label>

          {/* DOB + TOB */}
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
            <label style={{display:"flex",flexDirection:"column",gap:6}}>
              <span style={labelStyle}>Date of Birth</span>
              <input name="dob" type="date" value={form.dob} onChange={onChange}
                style={inputStyle} onFocus={e=>e.target.style.borderColor="#f0c052"} onBlur={e=>e.target.style.borderColor="rgba(240,192,82,.3)"}/>
            </label>
            <label style={{display:"flex",flexDirection:"column",gap:6}}>
              <span style={labelStyle}>Time of Birth</span>
              <input name="tob" type="time" value={form.tob} onChange={onChange}
                style={inputStyle} onFocus={e=>e.target.style.borderColor="#f0c052"} onBlur={e=>e.target.style.borderColor="rgba(240,192,82,.3)"}/>
              <span style={{fontSize:10,color:"#8f909d",fontStyle:"italic"}}>* check birth certificate</span>
            </label>
          </div>

          {/* Place */}
          <label style={{display:"flex",flexDirection:"column",gap:6}}>
            <span style={labelStyle}>Place of Birth</span>
            <div style={{position:"relative"}}>
              <span style={{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",color:"rgba(240,192,82,.6)",fontSize:16}}>📍</span>
              <input name="pob" value={form.pob} onChange={onChange}
                placeholder="Mumbai, Maharashtra, India"
                style={{...inputStyle, paddingLeft:36}}
                onFocus={e=>e.target.style.borderColor="#f0c052"} onBlur={e=>e.target.style.borderColor="rgba(240,192,82,.3)"}/>
            </div>
          </label>

          {/* Live numerology strip */}
          {(numbers.mulank || numbers.bhagyank || numbers.namank) ? (
            <div style={{display:"flex",gap:8,justifyContent:"center",padding:"8px 12px",background:"rgba(186,195,255,.06)",borderRadius:8,border:"1px solid rgba(186,195,255,.12)"}}>
              {[["Mulank",numbers.mulank,"#f0c052"],["Bhagyank",numbers.bhagyank,"#bac3ff"],["Namank",numbers.namank,"#cfbcff"]].map(([l,v,c])=>(
                <div key={l} style={{textAlign:"center",flex:1}}>
                  <div style={{fontSize:10,color:"#8f909d",letterSpacing:"0.08em",fontFamily:"Inter,sans-serif",textTransform:"uppercase"}}>{l}</div>
                  <div style={{fontFamily:"'Playfair Display',serif",fontSize:28,fontWeight:700,color:c,lineHeight:1}}>{v||"—"}</div>
                </div>
              ))}
            </div>
          ) : null}

          {error && <p style={{color:"#ffb4ab",fontSize:13,margin:0,padding:"8px 12px",background:"rgba(255,180,171,.08)",borderRadius:8,border:"1px solid rgba(255,180,171,.2)"}}>{error}</p>}

          <button type="submit" disabled={loading}
            style={{
              padding:"14px 0",marginTop:4,
              background: loading ? "rgba(92,107,192,.4)" : "linear-gradient(135deg,#5c6bc0,#4858ab)",
              color:"#f8f6ff",fontWeight:700,borderRadius:10,border:"none",cursor: loading?"not-allowed":"pointer",
              fontSize:13,letterSpacing:"0.12em",textTransform:"uppercase",
              boxShadow: loading ? "none" : "0 0 24px rgba(92,107,192,.45)",
              transition:"all .2s",display:"flex",alignItems:"center",justifyContent:"center",gap:10,
            }}>
            <span style={{color:"#f0c052"}}>✦</span>
            {loading ? "Reading the chart…" : "Reveal my Kundali"}
            <span style={{color:"#f0c052"}}>✦</span>
          </button>
        </form>

        {/* Bottom ornament */}
        <div style={{position:"absolute",bottom:-32,left:"50%",transform:"translateX(-50%)",display:"flex",alignItems:"center",gap:12,opacity:.35}}>
          <div style={{width:56,height:1,background:"linear-gradient(to right,transparent,white)"}}/>
          <span style={{fontSize:10}}>✦</span>
          <div style={{width:56,height:1,background:"linear-gradient(to left,transparent,white)"}}/>
        </div>
      </div>
    </div>
  );
}

// ─── Results Page ─────────────────────────────────────────────────────────────
function ResultsPage({ reading, form, numbers, onReset }) {
  const planets = PLANETS_ORDER.map(name => {
    const found = reading.planets?.find(p => p.planet?.toLowerCase()===name.toLowerCase());
    return found ? { ...found, planet: name } : { planet: name };
  });

  return (
    <div style={{display:"flex",minHeight:"100vh"}}>
      {/* Sidebar – desktop only */}
      <aside style={{
        display:"none", /* overridden by media query simulation below */
        position:"fixed",top:0,left:0,height:"100%",width:220,zIndex:40,
        background:"rgba(11,13,27,.85)",backdropFilter:"blur(20px)",
        borderRight:"1px solid rgba(255,255,255,.06)",flexDirection:"column",padding:"24px 0",
      }} className="kundali-sidebar">
        <div style={{padding:"0 20px 24px"}}>
          <div style={{fontFamily:"'Playfair Display',serif",fontSize:20,fontWeight:700,color:"#f0c052"}}>Jyotish Kundali</div>
          <div style={{fontSize:11,color:"#8f909d",letterSpacing:"0.1em",marginTop:2}}>VEDIC INSIGHTS</div>
        </div>
        {[["🌌","COSMOS"],["⏱","DASHA"],["💠","YOGA"],["🔢","NUMEROLOGY"],["📖","READINGS"]].map(([ic,lb],i)=>(
          <a key={lb} href="#" style={{
            display:"flex",alignItems:"center",gap:12,padding:"10px 20px",
            color: i===0?"#bac3ff":"#8f909d",
            background: i===0?"rgba(186,195,255,.1)":"transparent",
            borderRight: i===0?"3px solid #bac3ff":"3px solid transparent",
            textDecoration:"none",fontSize:11,letterSpacing:"0.09em",fontFamily:"Inter,sans-serif",fontWeight:600,
            transition:"all .2s",
          }}>{ic} {lb}</a>
        ))}
        <div style={{marginTop:"auto",padding:"16px 20px",borderTop:"1px solid rgba(255,255,255,.05)"}}>
          <button onClick={onReset} style={{
            width:"100%",padding:"9px 0",background:"rgba(240,192,82,.1)",border:"1px solid rgba(240,192,82,.25)",
            borderRadius:8,color:"#f0c052",cursor:"pointer",fontSize:11,letterSpacing:"0.1em",fontFamily:"Inter,sans-serif",fontWeight:600,
          }}>← NEW READING</button>
        </div>
      </aside>

      {/* Main */}
      <main style={{flex:1,padding:"80px 20px 60px",overflowY:"auto"}} className="kundali-main">
        <div style={{maxWidth:860,margin:"0 auto"}}>

          {/* Profile header */}
          <div style={{
            background:"rgba(255,255,255,.04)",backdropFilter:"blur(12px)",
            border:"1px solid rgba(255,255,255,.08)",borderRadius:14,
            padding:"28px 24px",display:"flex",flexWrap:"wrap",alignItems:"center",gap:24,
            marginBottom:32,position:"relative",overflow:"hidden",
          }}>
            <div style={{position:"absolute",top:-20,left:-20,width:120,height:120,background:"#5c6bc0",filter:"blur(40px)",opacity:.15}} />
            <div style={{width:80,height:80,borderRadius:"50%",border:"2px solid #f0c052",padding:3,background:"rgba(29,31,45,.6)",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:32}}>
              🪐
            </div>
            <div style={{flex:1,minWidth:200}}>
              <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(22px,4vw,34px)",fontWeight:700,color:"#e1e1f6",margin:"0 0 4px"}}>{form.name}</h2>
              <p style={{color:"#bac3ff",fontSize:14,margin:"0 0 8px",letterSpacing:"0.05em"}}>
                {reading.sunSign||"—"} Sun · {reading.moonSign||"—"} Moon · {reading.ascendant||"—"} Rising
              </p>
              <p style={{fontFamily:"'Playfair Display',serif",color:"#f0c052",fontSize:15,fontStyle:"italic",margin:0,opacity:.9}}>
                "The stars incline, but do not bind."
              </p>
            </div>
            <button onClick={onReset} style={{
              padding:"8px 20px",background:"linear-gradient(135deg,#5c6bc0,#3949ab)",
              color:"white",borderRadius:20,border:"none",cursor:"pointer",fontWeight:600,fontSize:13,
              boxShadow:"0 4px 16px rgba(92,107,192,.4)",
            }}>New Reading</button>
          </div>

          <div style={{display:"grid",gridTemplateColumns:"1fr",gap:24}} className="results-grid">

            {/* Left column */}
            <div style={{display:"flex",flexDirection:"column",gap:24}}>

              {/* Sacred Numerals */}
              <section>
                <SectionTitle icon="🔢" label="SACRED NUMERALS" />
                <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>
                  {[
                    {label:"MULANK",    value:numbers.mulank,    meaning:reading.mulankMeaning,   color:"#f0c052", border:"#f0c052"},
                    {label:"BHAGYANK", value:numbers.bhagyank,  meaning:reading.bhagyankMeaning, color:"#bac3ff", border:"#bac3ff"},
                    {label:"NAME NUMBER",value:numbers.namank,  meaning:reading.namankMeaning,   color:"#cfbcff", border:"#cfbcff"},
                  ].map(n=>(
                    <NumeralCard key={n.label} {...n} />
                  ))}
                </div>
              </section>

              {/* Planetary Positions */}
              <section>
                <SectionTitle icon="⭐" label="PLANETARY POSITIONS" />
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:12}}>
                  {planets.map(p=>{
                    const meta = PLANET_META[p.planet] || {glyph:"✦",color:"#e1e1f6",bg:"rgba(255,255,255,.06)"};
                    return (
                      <div key={p.planet} style={{
                        background:"rgba(255,255,255,.04)",backdropFilter:"blur(12px)",
                        border:"1px solid rgba(255,255,255,.07)",borderRadius:12,
                        padding:"14px 16px",display:"flex",alignItems:"center",gap:14,
                        position:"relative",overflow:"hidden",transition:"transform .2s",
                      }}
                        onMouseEnter={e=>e.currentTarget.style.transform="translateY(-2px)"}
                        onMouseLeave={e=>e.currentTarget.style.transform="translateY(0)"}>
                        <div style={{position:"absolute",right:-8,bottom:-8,fontSize:52,color:meta.color,opacity:.1}}>
                          {meta.glyph}
                        </div>
                        <div style={{width:42,height:42,borderRadius:"50%",background:meta.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,color:meta.color,flexShrink:0}}>
                          {meta.glyph}
                        </div>
                        <div>
                          <div style={{fontWeight:700,fontSize:14,color:"#e1e1f6"}}>{p.planet}</div>
                          <div style={{fontSize:11,color:"#8f909d",marginTop:1}}>
                            {p.sign||"—"} · {p.house ? `House ${p.house}` : "—"}
                            {p.degree ? ` · ${p.degree}` : ""}
                          </div>
                          {p.effect && <div style={{fontSize:11,color:meta.color,fontStyle:"italic",marginTop:3}}>{p.effect}</div>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Personalized Readings Accordion */}
              <section>
                <SectionTitle icon="📖" label="PERSONALIZED READINGS" />
                <Accordion reading={reading} />
              </section>
            </div>

            {/* Right column */}
            <div style={{display:"flex",flexDirection:"column",gap:24}}>

              {/* Overview strip */}
              <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>
                {[
                  {label:"NAKSHATRA",      value:reading.nakshatra||"—",      sub:reading.nakshatraPada ? `${reading.nakshatraPada} pada` : (reading.nakshatraLord||"")},
                  {label:"RULING PLANET",  value:reading.rulingPlanet||"—",   sub:reading.dashaInfo||""},
                  {label:"GEMSTONE",       value:reading.gemstone||"—",       sub:reading.gemstoneReason||""},
                ].map(o=>(
                  <div key={o.label} style={{background:"rgba(255,255,255,.04)",backdropFilter:"blur(12px)",border:"1px solid rgba(255,255,255,.07)",borderRadius:12,padding:"14px 16px",textAlign:"center"}}>
                    <div style={{fontSize:10,color:"#8f909d",letterSpacing:"0.09em",marginBottom:6,fontFamily:"Inter,sans-serif"}}>{o.label}</div>
                    <div style={{fontFamily:"'Playfair Display',serif",fontSize:17,fontWeight:700,color:"#e1e1f6"}}>{o.value}</div>
                    {o.sub && <div style={{fontSize:11,color:"#8f909d",marginTop:4,lineHeight:1.4}}>{o.sub}</div>}
                  </div>
                ))}
              </div>

              {/* Lucky Elements */}
              <section>
                <SectionTitle icon="🍀" label="LUCKY ELEMENTS" />
                <div style={{background:"rgba(255,255,255,.04)",backdropFilter:"blur(12px)",border:"1px solid rgba(255,255,255,.07)",borderRadius:12,overflow:"hidden"}}>
                  <div style={{padding:"14px 16px",borderBottom:"1px solid rgba(255,255,255,.07)"}}>
                    <div style={{fontSize:10,color:"#8f909d",letterSpacing:"0.09em",marginBottom:6}}>GEMSTONE</div>
                    <div style={{display:"flex",alignItems:"center",gap:8}}>
                      <div style={{width:10,height:10,borderRadius:"50%",background:"#fdd835",boxShadow:"0 0 8px #fdd835"}}/>
                      <span style={{fontWeight:700,fontSize:14}}>{reading.gemstone||"—"}</span>
                    </div>
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",padding:"14px 16px",borderBottom:"1px solid rgba(255,255,255,.07)",gap:12}}>
                    <div>
                      <div style={{fontSize:10,color:"#8f909d",letterSpacing:"0.09em",marginBottom:4}}>LUCKY NUMBERS</div>
                      <div style={{fontWeight:700,fontSize:14}}>{reading.luckyNumbers?.join(", ")||"—"}</div>
                    </div>
                    <div>
                      <div style={{fontSize:10,color:"#8f909d",letterSpacing:"0.09em",marginBottom:4}}>LUCKY DAYS</div>
                      <div style={{fontWeight:700,fontSize:14}}>{reading.luckyDays?.join(", ")||"—"}</div>
                    </div>
                  </div>
                  <div style={{padding:"14px 16px",borderBottom:"1px solid rgba(255,255,255,.07)"}}>
                    <div style={{fontSize:10,color:"#8f909d",letterSpacing:"0.09em",marginBottom:6}}>LUCKY COLORS</div>
                    <div style={{fontWeight:700,fontSize:14}}>{reading.luckyColors?.join(", ")||"—"}</div>
                  </div>
                  {reading.mantra && (
                    <div style={{padding:"14px 16px"}}>
                      <div style={{fontSize:10,color:"#8f909d",letterSpacing:"0.09em",marginBottom:6}}>DAILY MANTRA</div>
                      <div style={{background:"rgba(186,195,255,.07)",border:"1px solid rgba(186,195,255,.15)",borderRadius:8,padding:"10px 14px",fontStyle:"italic",color:"#bac3ff",fontSize:13,textAlign:"center"}}>
                        "{reading.mantra}"
                      </div>
                    </div>
                  )}
                </div>
              </section>

              {/* Vedic Remedies */}
              {reading.remedies?.length > 0 && (
                <section>
                  <SectionTitle icon="✦" label="VEDIC REMEDIES" />
                  <div style={{background:"rgba(255,255,255,.04)",backdropFilter:"blur(12px)",border:"1px solid rgba(255,255,255,.07)",borderRadius:12,padding:"16px 20px"}}>
                    <ul style={{listStyle:"none",margin:0,padding:0,display:"flex",flexDirection:"column",gap:10}}>
                      {reading.remedies.map((r,i)=>(
                        <li key={i} style={{display:"flex",gap:10,color:"#c6c5d3",fontSize:14,lineHeight:1.6}}>
                          <span style={{color:"#f0c052",flexShrink:0,marginTop:2}}>✦</span>{r}
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              )}
            </div>
          </div>

          <footer style={{marginTop:48,borderTop:"1px solid rgba(255,255,255,.07)",paddingTop:20,textAlign:"center",color:"#454651",fontSize:12}}>
            © 2024 Jyotish Kundali · All planetary calculations based on the Lahiri Ayanamsa.
          </footer>
        </div>
      </main>
    </div>
  );
}

// ─── Small helpers ────────────────────────────────────────────────────────────
function SectionTitle({ icon, label }) {
  return (
    <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:14}}>
      <span style={{fontSize:13}}>{icon}</span>
      <span style={{fontSize:11,letterSpacing:"0.1em",color:"#8f909d",fontFamily:"Inter,sans-serif",fontWeight:600}}>{label}</span>
    </div>
  );
}

function NumeralCard({ label, value, meaning, color, border }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{
      background:"rgba(255,255,255,.04)",backdropFilter:"blur(12px)",
      border:`1px solid rgba(255,255,255,.07)`,borderRadius:12,
      borderTop:`3px solid ${border}`,padding:"14px 12px",textAlign:"center",
      transition:"transform .2s",cursor:"pointer",
    }}
      onClick={()=>setOpen(o=>!o)}
      onMouseEnter={e=>e.currentTarget.style.transform="scale(1.02)"}
      onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}>
      <div style={{fontSize:10,color:"#8f909d",letterSpacing:"0.09em",fontFamily:"Inter,sans-serif"}}>{label}</div>
      <div style={{fontFamily:"'Playfair Display',serif",fontSize:52,fontWeight:700,color,lineHeight:1.1,margin:"6px 0"}}>{value||0}</div>
      {open && meaning && <p style={{fontSize:11,color:"#c6c5d3",lineHeight:1.6,marginTop:8,textAlign:"left"}}>{meaning}</p>}
      <div style={{fontSize:10,color:"#8f909d",marginTop:6}}>{open?"▲ hide":"▼ meaning"}</div>
    </div>
  );
}

const labelStyle = {
  fontSize:11, letterSpacing:"0.1em", color:"#f0c052",
  fontFamily:"Inter,sans-serif", fontWeight:600, textTransform:"uppercase",
};
const inputStyle = {
  width:"100%", background:"rgba(25,27,41,.7)", border:"1px solid rgba(240,192,82,.3)",
  borderRadius:8, padding:"11px 14px", color:"#e1e1f6", fontSize:15,
  fontFamily:"Inter,sans-serif", outline:"none", boxSizing:"border-box",
  transition:"border-color .2s",
};

// ─── Skeleton loader ──────────────────────────────────────────────────────────
function Skeleton() {
  return (
    <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:16,color:"#8f909d",position:"relative",zIndex:10}}>
      <div style={{fontFamily:"'Playfair Display',serif",fontSize:24,color:"#f0c052",animation:"pulse 1.8s infinite"}}>✦</div>
      <p style={{fontFamily:"Inter,sans-serif",fontSize:14,letterSpacing:"0.1em"}}>READING THE STARS…</p>
      <div style={{display:"flex",gap:8,marginTop:8}}>
        {[0,1,2].map(i=>(
          <div key={i} style={{width:8,height:8,borderRadius:"50%",background:"#f0c052",animation:`dotPulse 1.2s ${i*0.2}s infinite`}}/>
        ))}
      </div>
    </div>
  );
}

// ─── Top mobile header ────────────────────────────────────────────────────────
function TopBar({ hasReading, onReset }) {
  return (
    <header style={{
      position:"fixed",top:0,width:"100%",zIndex:50,
      display:"flex",justifyContent:"space-between",alignItems:"center",
      padding:"0 20px",height:60,
      background:"rgba(8,10,24,.6)",backdropFilter:"blur(14px)",
      borderBottom:"1px solid rgba(255,255,255,.07)",
    }}>
      <span style={{fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:700,color:"#f0c052"}}>Jyotish Kundali</span>
      {hasReading && (
        <button onClick={onReset} style={{
          padding:"6px 14px",background:"transparent",border:"1px solid rgba(240,192,82,.3)",
          borderRadius:20,color:"#f0c052",cursor:"pointer",fontSize:12,
          fontFamily:"Inter,sans-serif",letterSpacing:"0.08em",
        }}>← New Reading</button>
      )}
    </header>
  );
}

// ─── Root App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [form, setForm]       = useState({ name:"", dob:"", tob:"", pob:"" });
  const [reading, setReading] = useState(null);
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);

  const numbers = useMemo(() => getNumbers(form), [form]);

  function updateField(e) {
    const { name, value } = e.target;
    setForm(c => ({ ...c, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const { name, dob, tob, pob } = form;
    if (!name || !dob || !tob || !pob) {
      setError("Please fill in all four birth details.");
      return;
    }
    setLoading(true); setError("");
    try {
      const result = await fetchReading({ ...form, ...numbers });
      setReading(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function reset() { setReading(null); setError(""); }

  return (
    <>
      {/* Global styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Inter:wght@300;400;600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html, body { background: #080a18; color: #e1e1f6; font-family: Inter, sans-serif; overflow-x: hidden; }
        @keyframes rotateMandala { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }
        @keyframes dotPulse { 0%,100% { opacity: .2; transform: scale(.8); } 50% { opacity: 1; transform: scale(1.2); } }
        input[type="date"]::-webkit-calendar-picker-indicator,
        input[type="time"]::-webkit-calendar-picker-indicator { filter: invert(0.7) sepia(1) saturate(2) hue-rotate(0deg); cursor: pointer; }
        @media (min-width: 768px) {
          .kundali-sidebar { display: flex !important; }
          .kundali-main { margin-left: 220px !important; }
          .results-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* WebGL background — always visible */}
      <div style={{position:"fixed",inset:0,zIndex:0,opacity: reading ? 0.35 : 0.6}}>
        <StarfieldCanvas />
      </div>

      <TopBar hasReading={!!reading} onReset={reset} />

      {loading ? (
        <Skeleton />
      ) : reading ? (
        <ResultsPage reading={reading} form={form} numbers={numbers} onReset={reset} />
      ) : (
        <LandingPage form={form} onChange={updateField} onSubmit={handleSubmit}
          numbers={numbers} loading={loading} error={error} />
      )}
    </>
  );
}