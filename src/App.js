import React, { useState, useMemo } from "react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area, ComposedChart } from "recharts";
import { TrendingUp, Users, DollarSign, AlertTriangle, ChevronDown, Search, Bell, Settings, BarChart3, Brain, Cpu, Zap, UserPlus, Edit3, Check, X, ArrowUpRight, ArrowDownRight, Filter, Download, RefreshCw, Info, Layers, Target, Activity, Shield, Eye, Briefcase, Globe, Database, ShieldCheck, ExternalLink, Clock, Package, Minus } from "lucide-react";

/* ================================================================
   CORMA FORECAST DASHBOARD — PROTOTYPE
   Page 1: License Forecasting (Buy / Hold / Release per app)
   Page 2: AI Token Spend Tab (per-team breakdown + benchmarking)
   ================================================================ */

// =================== COLORS ===================
const C = {
  coral: "#FF6B6B", coralLight: "#FFF0F0",
  orange: "#FF8C42", orangeLight: "#FFF4EC",
  purple: "#7C5CFC", purpleLight: "#F3F0FF",
  blue: "#4A90D9", blueLight: "#EBF3FC",
  green: "#34C759", greenLight: "#E8FAE8",
  red: "#FF3B30", redLight: "#FFEBEA",
  navy: "#1E2761", dark: "#1A1A2E",
  g100: "#F8F9FA", g200: "#E9ECEF", g300: "#DEE2E6",
  g400: "#ADB5BD", g500: "#6C757D", g600: "#495057", g700: "#343A40",
  white: "#FFFFFF", sidebar: "#FAFAFA", sidebarActive: "#FFF0F0",
};

// =================== SHARED COMPONENTS ===================
const Badge = ({ bg, color, children }) => (
  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium" style={{ background: bg, color }}>{children}</span>
);

const MetricCard = ({ icon, label, value, sub, subColor, accent }) => (
  <div className="rounded-xl border p-4 flex-1 min-w-0" style={{ borderColor: C.g200, background: C.white }}>
    <div className="flex items-center gap-2 mb-1.5">
      <div className="p-1.5 rounded-lg" style={{ background: accent || C.g100 }}>{icon}</div>
      <span className="text-xs" style={{ color: C.g500 }}>{label}</span>
    </div>
    <div className="text-2xl font-bold" style={{ color: C.dark }}>{value}</div>
    {sub && <div className="text-xs mt-1" style={{ color: subColor || C.green }}>{sub}</div>}
  </div>
);

// =================== SIDEBAR ===================
const Sidebar = ({ page, setPage }) => {
  const Item = ({ id, icon, label, badge }) => (
    <button onClick={() => setPage(id)} className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all"
      style={{ background: page === id ? C.sidebarActive : "transparent", color: page === id ? C.coral : C.g600, fontWeight: page === id ? 600 : 400 }}>
      {icon}<span>{label}</span>
      {badge && <span className="ml-auto text-xs px-1.5 py-0.5 rounded" style={{ background: badge === "new" ? C.coral : "linear-gradient(135deg,#7C5CFC,#FF6B6B)", color: "white", fontSize: 9, fontWeight: 700 }}>{badge}</span>}
    </button>
  );
  const Section = ({ title }) => <div className="pt-3 pb-1 px-3"><span className="text-xs font-medium uppercase tracking-wider" style={{ color: C.g400 }}>{title}</span></div>;

  return (
    <div className="w-48 min-h-screen flex flex-col border-r" style={{ background: C.sidebar, borderColor: C.g200 }}>
      <div className="p-3 border-b flex items-center gap-2" style={{ borderColor: C.g200 }}>
        <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: C.coral }}><span className="text-white text-xs font-bold">S</span></div>
        <div className="truncate"><div className="text-xs font-semibold truncate" style={{ color: C.dark }}>Stark Part...</div><div className="text-xs truncate" style={{ color: C.g400 }}>contact@st...</div></div>
      </div>
      <div className="flex-1 p-2 space-y-0.5 overflow-y-auto">
        <Item id="overview" icon={<BarChart3 size={18}/>} label="Overview"/>
        <Item id="tasks" icon={<Check size={18}/>} label="Tasks"/>
        <Item id="data-sources" icon={<Layers size={18}/>} label="Data sources"/>
        <Section title="Resources"/>
        <Item id="applications" icon={<Target size={18}/>} label="Applications"/>
        <Item id="users" icon={<Users size={18}/>} label="Users"/>
        <Item id="licenses" icon={<Activity size={18}/>} label="Licenses"/>
        <Section title="Manage"/>
        <Item id="forecast" icon={<TrendingUp size={18}/>} label="Forecast" badge="NEW"/>
        <Item id="ai-spend" icon={<Brain size={18}/>} label="AI Spend" badge="NEW"/>
        <Item id="provisioning" icon={<Settings size={18}/>} label="Provisioning"/>
        <Item id="security" icon={<Shield size={18}/>} label="Security"/>
        <Item id="requests" icon={<Bell size={18}/>} label="Requests"/>
        <Item id="contracts" icon={<Briefcase size={18}/>} label="Contracts"/>
        <Item id="reviews" icon={<Eye size={18}/>} label="Reviews" badge="new"/>
      </div>
      <div className="p-3 border-t flex items-center gap-2" style={{ borderColor: C.g200 }}>
        <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: C.g300 }}><Users size={14}/></div>
        <div className="truncate"><div className="text-xs font-medium" style={{ color: C.dark }}>Richard Parker</div><div className="text-xs truncate" style={{ color: C.g400 }}>IT Administrator</div></div>
      </div>
    </div>
  );
};

// ==========================================
// PAGE 1: LICENSE FORECASTING
// ==========================================

// --- Data ---
const quarters = ["Q2 2026","Q3 2026","Q4 2026","Q1 2027"];
const histChart = [
  { m:"Apr 25",l:1840},{m:"May 25",l:1855},{m:"Jun 25",l:1890},{m:"Jul 25",l:1870},{m:"Aug 25",l:1875},{m:"Sep 25",l:1920},
  { m:"Oct 25",l:1980},{m:"Nov 25",l:1995},{m:"Dec 25",l:1950},{m:"Jan 26",l:1985},{m:"Feb 26",l:2020},{m:"Mar 26",l:2050},
];
const fcstChart = [
  { m:"Apr 26",p:2095,lo:2060,hi:2130},{m:"May 26",p:2130,lo:2080,hi:2180},{m:"Jun 26",p:2175,lo:2110,hi:2240},
  { m:"Jul 26",p:2150,lo:2070,hi:2230},{m:"Aug 26",p:2160,lo:2065,hi:2255},{m:"Sep 26",p:2220,lo:2110,hi:2330},
];
const appForecasts = [
  { app:"Slack",icon:"💬",current:340,q:[345,350,355,360],action:"hold",renewal:"Jun 15, 2026",cost:"€14/user/mo",confidence:92,source:"API + HRIS" },
  { app:"Notion",icon:"📝",current:280,q:[310,330,340,350],action:"buy",renewal:"May 1, 2026",cost:"€10/user/mo",confidence:88,source:"Agent + HRIS" },
  { app:"Adobe Photoshop",icon:"🎨",current:152,q:[140,130,125,120],action:"release",renewal:"Oct 1, 2026",cost:"€55/user/mo",confidence:85,source:"Agent" },
  { app:"Figma",icon:"✏️",current:95,q:[105,115,120,125],action:"buy",renewal:"Jul 20, 2026",cost:"€15/user/mo",confidence:90,source:"API" },
  { app:"Salesforce",icon:"☁️",current:210,q:[210,215,215,220],action:"hold",renewal:"Sep 1, 2026",cost:"€75/user/mo",confidence:94,source:"API + HRIS" },
  { app:"Jira",icon:"📋",current:310,q:[320,335,345,360],action:"buy",renewal:"Aug 12, 2026",cost:"€8/user/mo",confidence:91,source:"API" },
  { app:"Tableau",icon:"📊",current:244,q:[220,200,195,190],action:"release",renewal:"Apr 15, 2026",cost:"€42/user/mo",confidence:78,source:"Agent + LinkedIn" },
  { app:"HubSpot",icon:"🔶",current:165,q:[170,175,175,180],action:"hold",renewal:"Nov 1, 2026",cost:"€30/user/mo",confidence:86,source:"API" },
  { app:"Zoom",icon:"📹",current:363,q:[363,365,365,368],action:"hold",renewal:"Dec 1, 2026",cost:"€13/user/mo",confidence:96,source:"API + HRIS" },
  { app:"GitHub",icon:"🐙",current:180,q:[195,210,225,240],action:"buy",renewal:"Jul 1, 2026",cost:"€19/user/mo",confidence:89,source:"API + LinkedIn" },
  { app:"Miro",icon:"🟨",current:120,q:[110,100,95,90],action:"release",renewal:"Aug 15, 2026",cost:"€12/user/mo",confidence:74,source:"Agent" },
  { app:"BambooHR",icon:"🎋",current:289,q:[295,300,305,310],action:"hold",renewal:"Jan 1, 2027",cost:"€8/user/mo",confidence:95,source:"API + HRIS" },
];
const dataSources = [
  { name:"HRIS (BambooHR)",type:"API Integration",confidence:96,status:"live",lastSync:"2 hours ago",icon:<Database size={14}/> },
  { name:"Corma Extractor Agent",type:"Browser Agent",confidence:89,status:"live",lastSync:"6 hours ago",icon:<Brain size={14}/> },
  { name:"LinkedIn Job Scraper",type:"External Scrape",confidence:72,status:"live",lastSync:"12 hours ago",icon:<Globe size={14}/> },
  { name:"Indeed / Glassdoor",type:"External Scrape",confidence:65,status:"partial",lastSync:"1 day ago",icon:<Globe size={14}/> },
  { name:"Manual HR Input",type:"Human Input",confidence:99,status:"live",lastSync:"Just now",icon:<Edit3 size={14}/> },
];
const jobListings = [
  { role:"Senior Software Engineer",dept:"Engineering",platform:"LinkedIn",posted:"2d ago",licenses:8 },
  { role:"Product Designer",dept:"Design",platform:"LinkedIn",posted:"1w ago",licenses:6 },
  { role:"Marketing Manager",dept:"Marketing",platform:"Indeed",posted:"3d ago",licenses:5 },
  { role:"Data Analyst",dept:"Data",platform:"LinkedIn",posted:"5d ago",licenses:7 },
  { role:"Sales Representative (x3)",dept:"Sales",platform:"Glassdoor",posted:"1d ago",licenses:12 },
  { role:"DevOps Engineer",dept:"Engineering",platform:"LinkedIn",posted:"4d ago",licenses:9 },
];

const ForecastPage = () => {
  const [selectedQ, setSelectedQ] = useState(0);
  const [adj, setAdj] = useState({ engHires:6,mktHires:2,salesHires:3,designHires:1,dataHires:2,departures:4,buffer:2 });
  const [filterAction, setFilterAction] = useState("all");

  const totalAdj = adj.engHires+adj.mktHires+adj.salesHires+adj.designHires+adj.dataHires-adj.departures;
  const bufferMul = 1 + adj.buffer/100;

  const filteredApps = filterAction === "all" ? appForecasts : appForecasts.filter(a => a.action === filterAction);

  const actionCfg = {
    buy:   { bg:"#DCFCE7", color:"#16A34A", label:"Buy",     icon:<ArrowUpRight size={12}/> },
    hold:  { bg:"#FEF3C7", color:"#D97706", label:"Hold",    icon:<Minus size={12}/> },
    release:{ bg:"#FEE2E2",color:"#DC2626", label:"Release", icon:<ArrowDownRight size={12}/> },
  };

  const ConfidenceBar = ({ value }) => (
    <div className="flex items-center gap-2">
      <div className="w-16 h-1.5 rounded-full overflow-hidden" style={{ background: C.g200 }}>
        <div className="h-full rounded-full" style={{ width:`${value}%`, background: value >= 90 ? C.green : value >= 75 ? C.orange : C.red }}/>
      </div>
      <span className="text-xs font-medium" style={{ color: value >= 90 ? C.green : value >= 75 ? C.orange : C.red }}>{value}%</span>
    </div>
  );

  const AdjField = ({ label, emoji, field }) => (
    <div className="flex items-center justify-between p-2 rounded-lg" style={{ background: C.g100 }}>
      <span className="text-xs" style={{ color: C.g600 }}>{emoji} {label}</span>
      <div className="flex items-center gap-1">
        <button onClick={() => setAdj(p=>({...p,[field]:Math.max(0,p[field]-1)}))} className="w-5 h-5 rounded flex items-center justify-center text-xs font-bold" style={{ background: C.g200, color: C.g600 }}>−</button>
        <span className="w-6 text-center text-xs font-semibold" style={{ color: C.dark }}>{adj[field]}</span>
        <button onClick={() => setAdj(p=>({...p,[field]:p[field]+1}))} className="w-5 h-5 rounded flex items-center justify-center text-xs font-bold" style={{ background: C.coral, color:"white" }}>+</button>
      </div>
    </div>
  );

  return (
    <div className="flex-1 overflow-y-auto" style={{ background: C.g100 }}>
      {/* Header */}
      <div className="px-6 py-4 border-b flex items-center justify-between" style={{ background: C.white, borderColor: C.g200 }}>
        <div>
          <h1 className="text-xl font-bold" style={{ color: C.dark }}>Licence Forecasting</h1>
          <p className="text-xs" style={{ color: C.g500 }}>Projected licence requirements per application with recommended actions</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border" style={{ borderColor: C.g300, color: C.g600 }}><Download size={14}/> Export CSV</button>
          <button className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg" style={{ background: C.coral, color:"white" }}><RefreshCw size={14}/> Refresh</button>
        </div>
      </div>

      {/* Quarter Timeline */}
      <div className="px-6 pt-4">
        <div className="flex items-center gap-1 p-1 rounded-xl" style={{ background: C.g200 }}>
          {quarters.map((q,i) => (
            <button key={q} onClick={() => setSelectedQ(i)}
              className="flex-1 py-2 rounded-lg text-xs font-semibold text-center transition-all"
              style={{ background: selectedQ === i ? C.white : "transparent", color: selectedQ === i ? C.coral : C.g500, boxShadow: selectedQ === i ? "0 1px 3px rgba(0,0,0,0.08)" : "none" }}>
              {q}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 space-y-5">
        {/* Top Metrics */}
        <div className="flex gap-3">
          <MetricCard icon={<Activity size={16} style={{color:C.coral}}/>} label="Current Total" value="2,050" sub="+31 this quarter" accent={C.coralLight}/>
          <MetricCard icon={<TrendingUp size={16} style={{color:C.purple}}/>} label={`Predicted (${quarters[selectedQ]})`} value={`${Math.round((2095 + selectedQ*60)*bufferMul + totalAdj*2).toLocaleString()}`} sub="with manual adjustments" subColor={C.purple} accent={C.purpleLight}/>
          <MetricCard icon={<ArrowUpRight size={16} style={{color:C.green}}/>} label="Apps to Buy" value={appForecasts.filter(a=>a.action==="buy").length.toString()} sub={`+${appForecasts.filter(a=>a.action==="buy").reduce((s,a)=>s+(a.q[selectedQ]-a.current),0)} licences`} accent={C.greenLight}/>
          <MetricCard icon={<ArrowDownRight size={16} style={{color:C.red}}/>} label="Apps to Release" value={appForecasts.filter(a=>a.action==="release").length.toString()} sub={`${appForecasts.filter(a=>a.action==="release").reduce((s,a)=>s+(a.q[selectedQ]-a.current),0)} licences`} subColor={C.red} accent={C.redLight}/>
          <MetricCard icon={<DollarSign size={16} style={{color:C.orange}}/>} label="Est. Savings" value="€83,686" sub="from right-sizing" accent={C.orangeLight}/>
        </div>

        {/* Main content: Table (left) + Manual Panel (right) */}
        <div className="flex gap-4">
          {/* LEFT: Forecast Chart + App Table */}
          <div className="flex-1 space-y-4 min-w-0">
            {/* Chart */}
            <div className="rounded-xl border p-4" style={{ background: C.white, borderColor: C.g200 }}>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-semibold" style={{ color: C.dark }}>Total Licence Trend & Forecast</h2>
                <div className="flex gap-3 text-xs" style={{ color: C.g400 }}>
                  <span className="flex items-center gap-1"><span style={{ width:12,height:2,background:C.blue,display:"inline-block",borderRadius:2 }}></span>Actual</span>
                  <span className="flex items-center gap-1"><span style={{ width:12,height:2,background:C.purple,display:"inline-block",borderRadius:2, borderTop:"1px dashed" }}></span>Predicted</span>
                  <span className="flex items-center gap-1"><span style={{ width:12,height:12,background:C.purple,display:"inline-block",borderRadius:2,opacity:0.15 }}></span>Confidence</span>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <ComposedChart data={[
                  ...histChart.map(d=>({m:d.m,actual:d.l})),
                  ...fcstChart.map(d=>({m:d.m,predicted:d.p,lo:d.lo,hi:d.hi})),
                ]}>
                  <CartesianGrid strokeDasharray="3 3" stroke={C.g200}/>
                  <XAxis dataKey="m" tick={{fontSize:10,fill:C.g500}}/>
                  <YAxis tick={{fontSize:10,fill:C.g500}} domain={["dataMin-50","dataMax+50"]}/>
                  <Tooltip contentStyle={{borderRadius:8,border:`1px solid ${C.g200}`,fontSize:11}}
                    formatter={(value, name) => {
                      const labels = { actual:"Actual Licences", predicted:"Predicted Licences", hi:null, lo:null };
                      if (labels[name] === null) return null;
                      return [value.toLocaleString(), labels[name] || name];
                    }}
                    itemSorter={() => 0}
                    labelStyle={{fontWeight:600,marginBottom:2}}
                  />
                  <Area dataKey="hi" fill={C.purple} fillOpacity={0.08} stroke="none" name="hi" legendType="none"/>
                  <Area dataKey="lo" fill={C.white} fillOpacity={1} stroke="none" name="lo" legendType="none"/>
                  <Line type="monotone" dataKey="actual" stroke={C.blue} strokeWidth={2} dot={{r:2,fill:C.blue}} name="actual"/>
                  <Line type="monotone" dataKey="predicted" stroke={C.purple} strokeWidth={2} strokeDasharray="6 3" dot={{r:2,fill:C.purple}} name="predicted"/>
                </ComposedChart>
              </ResponsiveContainer>
            </div>

            {/* App Table with Buy/Hold/Release */}
            <div className="rounded-xl border p-4" style={{ background: C.white, borderColor: C.g200 }}>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-semibold" style={{ color: C.dark }}>Application Licence Forecast — {quarters[selectedQ]}</h2>
                <div className="flex gap-1.5">
                  {["all","buy","hold","release"].map(f => (
                    <button key={f} onClick={() => setFilterAction(f)}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-all"
                      style={{ background: filterAction === f ? (f==="all"?C.dark:actionCfg[f]?.bg||C.g100) : C.g100, color: filterAction === f ? (f==="all"?C.white:actionCfg[f]?.color||C.g600) : C.g500 }}>
                      {f === "all" ? `All (${appForecasts.length})` : `${f} (${appForecasts.filter(a=>a.action===f).length})`}
                    </button>
                  ))}
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr style={{ borderBottom:`1px solid ${C.g200}` }}>
                      {["Application","Current","Q2","Q3","Q4","Q1 27","Action","Renewal","Confidence","Source"].map(h => (
                        <th key={h} className="text-left py-2 px-2 text-xs font-semibold" style={{ color: C.g500 }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredApps.map((app,i) => {
                      const ac = actionCfg[app.action];
                      const delta = app.q[selectedQ] - app.current;
                      return (
                        <tr key={i} className="hover:bg-gray-50 transition-colors" style={{ borderBottom:`1px solid ${C.g100}` }}>
                          <td className="py-2.5 px-2">
                            <div className="flex items-center gap-2">
                              <span className="text-base">{app.icon}</span>
                              <div>
                                <div className="text-sm font-medium" style={{ color: C.dark }}>{app.app}</div>
                                <div className="text-xs" style={{ color: C.g400 }}>{app.cost}</div>
                              </div>
                            </div>
                          </td>
                          <td className="py-2.5 px-2 text-sm" style={{ color: C.g600 }}>{app.current}</td>
                          {app.q.map((v,qi) => (
                            <td key={qi} className="py-2.5 px-2 text-sm font-medium" style={{
                              color: qi === selectedQ ? C.dark : C.g400,
                              background: qi === selectedQ ? C.purpleLight : "transparent",
                              borderRadius: qi === selectedQ ? 6 : 0,
                            }}>
                              {v}
                              {qi === selectedQ && <span className="text-xs ml-1" style={{ color: delta > 0 ? C.green : delta < 0 ? C.red : C.g400 }}>
                                ({delta > 0 ? "+" : ""}{delta})
                              </span>}
                            </td>
                          ))}
                          <td className="py-2.5 px-2">
                            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold" style={{ background: ac.bg, color: ac.color }}>
                              {ac.icon} {ac.label}
                            </span>
                          </td>
                          <td className="py-2.5 px-2 text-xs" style={{ color: C.g500 }}>{app.renewal}</td>
                          <td className="py-2.5 px-2"><ConfidenceBar value={app.confidence}/></td>
                          <td className="py-2.5 px-2">
                            <span className="text-xs px-1.5 py-0.5 rounded" style={{ background: C.g100, color: C.g600 }}>{app.source}</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Job Listings */}
            <div className="rounded-xl border p-4" style={{ background: C.white, borderColor: C.g200 }}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Globe size={16} style={{ color: C.blue }}/>
                  <h2 className="text-sm font-semibold" style={{ color: C.dark }}>Job Listing Intelligence</h2>
                  <Badge bg={C.blueLight} color={C.blue}>Auto-scraped</Badge>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {jobListings.map((j,i) => (
                  <div key={i} className="flex items-center justify-between p-2.5 rounded-lg" style={{ background: C.g100 }}>
                    <div>
                      <div className="text-xs font-medium" style={{ color: C.dark }}>{j.role}</div>
                      <div className="text-xs" style={{ color: C.g400 }}>{j.dept} · {j.platform} · {j.posted}</div>
                    </div>
                    <span className="text-xs font-semibold" style={{ color: C.purple }}>+{j.licenses} lic</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Manual Input Panel + Data Source Confidence */}
          <div className="w-72 flex-shrink-0 space-y-4">
            {/* Manual Adjustments */}
            <div className="rounded-xl border p-4 sticky top-4" style={{ background: C.white, borderColor: C.g200 }}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5">
                  <Edit3 size={14} style={{ color: C.coral }}/>
                  <h3 className="text-sm font-semibold" style={{ color: C.dark }}>Manual Adjustments</h3>
                </div>
                <Badge bg={C.coralLight} color={C.coral}>HR Input</Badge>
              </div>
              <p className="text-xs mb-3" style={{ color: C.g400 }}>Override AI forecast with your internal knowledge. Changes update predictions in real-time.</p>
              <div className="space-y-2">
                <AdjField label="Engineering" emoji="👨‍💻" field="engHires"/>
                <AdjField label="Marketing" emoji="📢" field="mktHires"/>
                <AdjField label="Sales" emoji="💼" field="salesHires"/>
                <AdjField label="Design" emoji="🎨" field="designHires"/>
                <AdjField label="Data / Analytics" emoji="📊" field="dataHires"/>
                <div className="border-t my-2" style={{ borderColor: C.g200 }}/>
                <AdjField label="Planned Departures" emoji="👋" field="departures"/>
                <div className="flex items-center justify-between p-2 rounded-lg" style={{ background: C.g100 }}>
                  <span className="text-xs" style={{ color: C.g600 }}>🛡️ Buffer %</span>
                  <div className="flex items-center gap-1.5">
                    <input type="range" min="0" max="10" value={adj.buffer}
                      onChange={e => setAdj(p=>({...p,buffer:parseInt(e.target.value)}))} className="w-14" style={{ accentColor: C.coral }}/>
                    <span className="text-xs font-semibold w-6 text-right" style={{ color: C.dark }}>{adj.buffer}%</span>
                  </div>
                </div>
              </div>
              <div className="mt-3 p-2.5 rounded-lg text-center" style={{ background: C.purpleLight }}>
                <div className="text-xs" style={{ color: C.g500 }}>Net adjustment</div>
                <div className="text-lg font-bold" style={{ color: C.purple }}>+{totalAdj} hires · {adj.buffer}% buffer</div>
              </div>
            </div>

            {/* Data Source Confidence */}
            <div className="rounded-xl border p-4" style={{ background: C.white, borderColor: C.g200 }}>
              <div className="flex items-center gap-1.5 mb-3">
                <Database size={14} style={{ color: C.orange }}/>
                <h3 className="text-sm font-semibold" style={{ color: C.dark }}>Data Source Confidence</h3>
              </div>
              <div className="space-y-2.5">
                {dataSources.map((ds,i) => (
                  <div key={i} className="p-2 rounded-lg" style={{ background: C.g100 }}>
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-1.5">
                        <span style={{ color: C.g500 }}>{ds.icon}</span>
                        <span className="text-xs font-medium" style={{ color: C.dark }}>{ds.name}</span>
                      </div>
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: ds.status === "live" ? C.green : C.orange }}/>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs" style={{ color: C.g400 }}>{ds.type} · {ds.lastSync}</span>
                      <div className="flex items-center gap-1">
                        <div className="w-10 h-1 rounded-full overflow-hidden" style={{ background: C.g200 }}>
                          <div className="h-full rounded-full" style={{ width:`${ds.confidence}%`, background: ds.confidence >= 90 ? C.green : ds.confidence >= 75 ? C.orange : C.red }}/>
                        </div>
                        <span className="text-xs font-medium" style={{ color: ds.confidence >= 90 ? C.green : ds.confidence >= 75 ? C.orange : C.red }}>{ds.confidence}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-3 p-2 rounded-lg" style={{ background: C.orangeLight }}>
                <div className="flex items-center gap-1 mb-1">
                  <Info size={12} style={{ color: C.orange }}/>
                  <span className="text-xs font-semibold" style={{ color: C.orange }}>Blended Confidence: 84%</span>
                </div>
                <p className="text-xs" style={{ color: C.g500 }}>Weighted average across all data sources. Higher confidence = more reliable forecast.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// PAGE 2: AI TOKEN SPEND (Apps page tab)
// ==========================================

const teamTokenData = [
  { team:"Engineering", claude:4200,chatgpt:2800,cursor:3500,total:10500,users:82,budget:12000 },
  { team:"Marketing", claude:2100,chatgpt:1800,cursor:200,total:4100,users:45,budget:4500 },
  { team:"Sales", claude:1800,chatgpt:2200,cursor:100,total:4100,users:56,budget:3800 },
  { team:"Design", claude:1200,chatgpt:600,cursor:1800,total:3600,users:24,budget:4000 },
  { team:"Data / Analytics", claude:2800,chatgpt:1500,cursor:2200,total:6500,users:32,budget:7000 },
  { team:"HR", claude:800,chatgpt:900,cursor:50,total:1750,users:18,budget:2000 },
  { team:"Finance", claude:400,chatgpt:600,cursor:80,total:1080,users:14,budget:1500 },
  { team:"Product", claude:1600,chatgpt:1000,cursor:900,total:3500,users:22,budget:3500 },
];
const benchmarkData = [
  { metric:"Avg tokens/user/month", yours:"48.2K", benchmark:"42.1K", status:"above", delta:"+14%" },
  { metric:"Avg cost/user/month", yours:"€21.40", benchmark:"€18.50", status:"above", delta:"+16%" },
  { metric:"AI adoption rate", yours:"63.6%", benchmark:"52.0%", status:"better", delta:"+22%" },
  { metric:"Cursor adoption (eng)", yours:"78%", benchmark:"61%", status:"better", delta:"+28%" },
  { metric:"Claude vs GPT ratio", yours:"60:40", benchmark:"45:55", status:"neutral", delta:"—" },
  { metric:"Cost efficiency score", yours:"82/100", benchmark:"76/100", status:"better", delta:"+8%" },
];
const trendData = [
  { m:"Oct",claude:4200,chatgpt:3800,cursor:1800 },
  { m:"Nov",claude:5100,chatgpt:4200,cursor:2400 },
  { m:"Dec",claude:4800,chatgpt:3500,cursor:2800 },
  { m:"Jan",claude:6200,chatgpt:4800,cursor:3200 },
  { m:"Feb",claude:7500,chatgpt:5200,cursor:3800 },
  { m:"Mar",claude:8100,chatgpt:5800,cursor:4200 },
];
const aiPie = [
  { name:"Claude",value:8100,color:C.purple },
  { name:"ChatGPT",value:5800,color:C.blue },
  { name:"Cursor",value:4200,color:C.green },
];

const AITokenSpendPage = () => {
  const totalCost = teamTokenData.reduce((s,t) => s + t.total, 0);
  const totalUsers = teamTokenData.reduce((s,t) => s + t.users, 0);

  return (
    <div className="flex-1 overflow-y-auto" style={{ background: C.g100 }}>
      {/* Header */}
      <div className="px-6 py-4 border-b flex items-center justify-between" style={{ background: C.white, borderColor: C.g200 }}>
        <div>
          <h1 className="text-xl font-bold" style={{ color: C.dark }}>AI Token Spend</h1>
          <p className="text-xs" style={{ color: C.g500 }}>Track LLM token usage, costs, and efficiency across teams — powered by Corma Extractor Agent</p>
        </div>
        <div className="flex items-center gap-2">
          <select className="text-xs border rounded-lg px-3 py-1.5" style={{ borderColor: C.g300 }}>
            <option>Last 6 months</option>
            <option>Last 3 months</option>
            <option>Last 12 months</option>
          </select>
          <button className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border" style={{ borderColor: C.g300, color: C.g600 }}><Download size={14}/> Export</button>
          <button className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg" style={{ background: C.purple, color:"white" }}>
            <Brain size={14}/> Configure Agent
          </button>
        </div>
      </div>

        <div className="p-6 space-y-5">
          {/* Top Metrics */}
          <div className="flex gap-3">
            <MetricCard icon={<Brain size={16} style={{color:C.purple}}/>} label="Total AI Spend (March)" value={`€${Math.round(totalCost*0.22).toLocaleString()}`} sub="+18% vs Feb" subColor={C.red} accent={C.purpleLight}/>
            <MetricCard icon={<Cpu size={16} style={{color:C.blue}}/>} label="Total Tokens (March)" value={`${(totalCost/1000).toFixed(1)}M`} sub="+15% vs Feb" subColor={C.orange} accent={C.blueLight}/>
            <MetricCard icon={<Users size={16} style={{color:C.coral}}/>} label="Active AI Users" value={totalUsers.toString()} sub={`of 363 employees (${Math.round(totalUsers/363*100)}%)`} subColor={C.g500} accent={C.coralLight}/>
            <MetricCard icon={<Zap size={16} style={{color:C.green}}/>} label="Cost Efficiency" value="82/100" sub="Above industry avg (76)" accent={C.greenLight}/>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {/* Token Trend Chart */}
            <div className="col-span-2 rounded-xl border p-4" style={{ background: C.white, borderColor: C.g200 }}>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h2 className="text-sm font-semibold" style={{ color: C.dark }}>Token Usage by AI Provider</h2>
                  <p className="text-xs" style={{ color: C.g400 }}>Monthly token consumption tracked by Corma Extractor Agent (in thousands)</p>
                </div>
                <select className="text-xs border rounded-lg px-2 py-1" style={{ borderColor: C.g300 }}>
                  <option>Last 6 months</option>
                  <option>Last 3 months</option>
                </select>
              </div>
              <ResponsiveContainer width="100%" height={240}>
                <AreaChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={C.g200}/>
                  <XAxis dataKey="m" tick={{fontSize:10,fill:C.g500}}/>
                  <YAxis tick={{fontSize:10,fill:C.g500}} tickFormatter={v=>`${(v/1000).toFixed(0)}K`}/>
                  <Tooltip contentStyle={{borderRadius:8,border:`1px solid ${C.g200}`,fontSize:11}} formatter={v=>`${v.toLocaleString()} tokens`}/>
                  <Area type="monotone" dataKey="claude" stackId="1" fill={C.purple} fillOpacity={0.75} stroke={C.purple} name="Claude"/>
                  <Area type="monotone" dataKey="chatgpt" stackId="1" fill={C.blue} fillOpacity={0.75} stroke={C.blue} name="ChatGPT"/>
                  <Area type="monotone" dataKey="cursor" stackId="1" fill={C.green} fillOpacity={0.75} stroke={C.green} name="Cursor"/>
                  <Legend iconType="circle" wrapperStyle={{fontSize:11}}/>
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* AI Spend Pie */}
            <div className="rounded-xl border p-4" style={{ background: C.white, borderColor: C.g200 }}>
              <h2 className="text-sm font-semibold mb-1" style={{ color: C.dark }}>Spend by AI Tool</h2>
              <p className="text-xs mb-2" style={{ color: C.g400 }}>March 2026</p>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie data={aiPie} cx="50%" cy="50%" innerRadius={45} outerRadius={65} paddingAngle={4} dataKey="value">
                    {aiPie.map((e,i) => <Cell key={i} fill={e.color}/>)}
                  </Pie>
                  <Tooltip contentStyle={{borderRadius:8,fontSize:11}} formatter={v=>`${v.toLocaleString()} tokens`}/>
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-1.5">
                {aiPie.map((d,i) => (
                  <div key={i} className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full" style={{background:d.color}}/>{d.name}</span>
                    <span style={{color:C.g600}}>{(d.value/1000).toFixed(1)}M tokens</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Per-Team Breakdown Table */}
          <div className="rounded-xl border p-4" style={{ background: C.white, borderColor: C.g200 }}>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold" style={{ color: C.dark }}>Per-Team AI Token Usage — March 2026</h2>
              <button className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg border" style={{ borderColor: C.g300, color: C.g600 }}><Download size={12}/> Export</button>
            </div>
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom:`1px solid ${C.g200}` }}>
                  {["Team","Claude","ChatGPT","Cursor","Total Tokens","Users","Avg/User","Budget","Status"].map(h => (
                    <th key={h} className="text-left py-2 px-2 text-xs font-semibold" style={{ color: C.g500 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {teamTokenData.map((t,i) => {
                  const pct = Math.round(t.total/t.budget*100);
                  const overBudget = pct > 100;
                  return (
                    <tr key={i} className="hover:bg-gray-50 transition-colors" style={{ borderBottom:`1px solid ${C.g100}` }}>
                      <td className="py-2.5 px-2 text-sm font-medium" style={{ color: C.dark }}>{t.team}</td>
                      <td className="py-2.5 px-2 text-xs" style={{ color: C.g600 }}>{(t.claude/1000).toFixed(1)}K</td>
                      <td className="py-2.5 px-2 text-xs" style={{ color: C.g600 }}>{(t.chatgpt/1000).toFixed(1)}K</td>
                      <td className="py-2.5 px-2 text-xs" style={{ color: C.g600 }}>{(t.cursor/1000).toFixed(1)}K</td>
                      <td className="py-2.5 px-2 text-sm font-semibold" style={{ color: C.dark }}>{(t.total/1000).toFixed(1)}K</td>
                      <td className="py-2.5 px-2 text-xs" style={{ color: C.g600 }}>{t.users}</td>
                      <td className="py-2.5 px-2 text-xs" style={{ color: C.g600 }}>{(t.total/t.users/1000).toFixed(1)}K</td>
                      <td className="py-2.5 px-2">
                        <div className="flex items-center gap-1.5">
                          <div className="w-12 h-1.5 rounded-full overflow-hidden" style={{ background: C.g200 }}>
                            <div className="h-full rounded-full" style={{ width:`${Math.min(pct,100)}%`, background: overBudget ? C.red : pct > 85 ? C.orange : C.green }}/>
                          </div>
                          <span className="text-xs" style={{ color: C.g400 }}>{pct}%</span>
                        </div>
                      </td>
                      <td className="py-2.5 px-2">
                        <span className="text-xs px-1.5 py-0.5 rounded font-medium" style={{
                          background: overBudget ? C.redLight : pct > 85 ? C.orangeLight : C.greenLight,
                          color: overBudget ? C.red : pct > 85 ? C.orange : C.green,
                        }}>
                          {overBudget ? "Over" : pct > 85 ? "Warning" : "On track"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Benchmarking Card */}
          <div className="rounded-xl border p-4" style={{ background: C.white, borderColor: C.g200 }}>
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="text-sm font-semibold" style={{ color: C.dark }}>Industry Benchmarking</h2>
                <p className="text-xs" style={{ color: C.g400 }}>Your AI usage vs similar-sized companies (200-500 employees, SaaS industry)</p>
              </div>
              <Badge bg={C.orangeLight} color={C.orange}>Based on 200+ companies</Badge>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {benchmarkData.map((b,i) => (
                <div key={i} className="p-3 rounded-lg" style={{ background: C.g100 }}>
                  <div className="text-xs mb-2" style={{ color: C.g500 }}>{b.metric}</div>
                  <div className="flex items-end justify-between">
                    <div>
                      <div className="text-lg font-bold" style={{ color: C.dark }}>{b.yours}</div>
                      <div className="text-xs" style={{ color: C.g400 }}>You</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium" style={{ color: C.g500 }}>{b.benchmark}</div>
                      <div className="text-xs" style={{ color: C.g400 }}>Industry</div>
                    </div>
                  </div>
                  <div className="mt-2 text-xs font-semibold" style={{
                    color: b.status === "better" ? C.green : b.status === "above" ? C.orange : C.g500
                  }}>
                    {b.delta} {b.status === "better" ? "✓ Ahead" : b.status === "above" ? "↑ Above avg" : ""}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 flex gap-2">
              <div className="flex-1 p-3 rounded-lg" style={{ background: C.greenLight }}>
                <div className="text-xs font-semibold mb-1" style={{ color: C.green }}>✓ Strengths</div>
                <p className="text-xs" style={{ color: C.g600 }}>Higher AI adoption rate and Cursor usage in engineering. Good cost efficiency score overall.</p>
              </div>
              <div className="flex-1 p-3 rounded-lg" style={{ background: C.orangeLight }}>
                <div className="text-xs font-semibold mb-1" style={{ color: C.orange }}>⚠ Opportunities</div>
                <p className="text-xs" style={{ color: C.g600 }}>Per-user token cost is 16% above average. Consider switching Sales team from Claude Opus to Sonnet for routine tasks.</p>
              </div>
            </div>
          </div>
        </div>
    </div>
  );
};

// =================== MAIN APP ===================
export default function CormaForecastDashboard() {
  const [page, setPage] = useState("forecast");

  return (
    <div className="flex min-h-screen" style={{ fontFamily:"'Inter',-apple-system,BlinkMacSystemFont,sans-serif" }}>
      <Sidebar page={page} setPage={setPage}/>
      {page === "forecast" && <ForecastPage/>}
      {page === "ai-spend" && <AITokenSpendPage/>}
      {page !== "forecast" && page !== "ai-spend" && (
        <div className="flex-1 flex items-center justify-center" style={{ background: C.g100 }}>
          <div className="text-center">
            <div className="text-5xl mb-3">🚧</div>
            <h2 className="text-lg font-semibold" style={{ color: C.dark }}>Prototype Demo</h2>
            <p className="text-sm mt-1" style={{ color: C.g500 }}>Click <b style={{color:C.coral}}>Forecast</b> or <b style={{color:C.coral}}>AI Spend</b> in the sidebar to see the new features</p>
          </div>
        </div>
      )}
    </div>
  );
}
