import { useState, useEffect, useRef } from "react";

const PRODUCTS = {
  "オルディーブ":[
    {c:"39240",n:"オキシダン 3%"},{c:"39244",n:"3-NB"},{c:"39246",n:"5-NB"},{c:"39247",n:"5-CB"},
    {c:"39260",n:"6-NB"},{c:"39261",n:"6-CB"},{c:"39302",n:"9-NB"},{c:"39303",n:"9-CB"},
    {c:"39334",n:"13-NB"},{c:"39335",n:"13-CB"},{c:"39338",n:"13-20"},{c:"39951",n:"9-fPK"},
    {c:"38800",n:"13-gLAP"},{c:"38802",n:"9-gLAP"},{c:"38805",n:"6-gLAP"},
    {c:"38812",n:"13-gLIR"},{c:"38901",n:"13-reLL"},{c:"38903",n:"9-reLL"},{c:"38906",n:"6-reLL"},
    {c:"38921",n:"13-reBL"},{c:"38923",n:"9-reBL"},{c:"38931",n:"C13-CL+"}
  ],
  "アディクシー":[
    {c:"38335",n:"オキシ 4.5%"},{c:"38301",n:"13-SA"},{c:"38302",n:"9-SA"},{c:"38303",n:"7-SA"},
    {c:"38304",n:"5-SA"},{c:"38305",n:"3-SA"},{c:"38306",n:"13-GP"},{c:"38307",n:"9-GP"},
    {c:"38308",n:"7-GP"},{c:"38309",n:"5-GP"},{c:"38311",n:"13-EM"},{c:"38312",n:"9-EM"},
    {c:"38313",n:"7-EM"},{c:"38314",n:"5-EM"},{c:"38317",n:"9-AM"},{c:"38318",n:"7-AM"},
    {c:"38321",n:"13-SI"},{c:"38322",n:"9-SI"},{c:"38323",n:"7-SI"},{c:"38324",n:"5-SI"},
    {c:"38341",n:"13-ST"},{c:"38342",n:"9-ST"},{c:"38343",n:"7-ST"},{c:"38344",n:"5-ST"},
    {c:"38346",n:"13-PG"},{c:"38347",n:"9-PG"},{c:"38348",n:"7-PG"},{c:"38349",n:"5-PG"},
    {c:"38384",n:"13-BP"},{c:"38385",n:"9-BP"},{c:"38386",n:"7-BP"},
    {c:"38389",n:"13-LEP"},{c:"38390",n:"9-LEP"},{c:"38391",n:"7-LEP"},{c:"38392",n:"5-LEP"},
    {c:"38395",n:"9-LAP"},{c:"38396",n:"7-LAP"},
    {c:"38400",n:"13-BOR"},{c:"38401",n:"9-BOR"},{c:"38402",n:"7-BOR"},{c:"38403",n:"5-BOR"},
    {c:"38405",n:"13-SAM"},{c:"38406",n:"9-SAM"},{c:"38407",n:"7-SAM"},{c:"38408",n:"5-SAM"},{c:"38329",n:"BL"}
  ],
  "クリスタル":[
    {c:"38035",n:"オキシ 6%"},{c:"38036",n:"オキシ 4.5%"},{c:"38034",n:"c0-CL"},
    {c:"38122",n:"c13-roBG"},{c:"38124",n:"c9-roBG"},{c:"38125",n:"c13-tpGG"},
    {c:"38127",n:"c9-tpGG"},{c:"38128",n:"c13-ceBL"},{c:"38130",n:"c9-ceBL"},
    {c:"38131",n:"c13-opGR"},{c:"38133",n:"c9-opGR"},{c:"38134",n:"c13-caPK"},
    {c:"38136",n:"c9-caPK"},{c:"38137",n:"c-QU"}
  ],
  "シーディル":[
    {c:"38724",n:"オキシ 6%"},{c:"38725",n:"オキシ 3%"},{c:"38701",n:"s9-CN"},{c:"38702",n:"s8-CN"},
    {c:"38703",n:"s7-CN"},{c:"38704",n:"s6-CN"},{c:"38705",n:"s5-CN"},{c:"38706",n:"s3-CN"},
    {c:"38707",n:"s8-HG"},{c:"38708",n:"s7-HG"},{c:"38709",n:"s6-HG"},{c:"38710",n:"s5-HG"},
    {c:"38711",n:"s8-OK"},{c:"38712",n:"s7-OK"},{c:"38719",n:"s8-PA"},{c:"38720",n:"s7-PA"},
    {c:"38721",n:"s6-PA"},{c:"38723",n:"s0-CL"},{c:"38742",n:"s12-CL"}
  ],
  "ルドレス":[
    {c:"36015",n:"L-WB"},{c:"36016",n:"M-WB"},{c:"36017",n:"D-WB"},
    {c:"36019",n:"M-MB"},{c:"36020",n:"D-MB"},{c:"36035",n:"BK"},{c:"36037",n:"CL"}
  ],
  "インターバルリケア":[
    {c:"38731",n:"s8-CN/iセット"},{c:"38732",n:"s7-CN/iセット"},{c:"38733",n:"s5-CN/iセット"},
    {c:"38734",n:"s8-HG/iセット"},{c:"38735",n:"s7-HG/iセット"}
  ],
  "アシジュバン":[
    {c:"220116",n:"Re シャンプーR 600ml"},{c:"220119",n:"Re トリートメントR 600g"},
    {c:"220122",n:"Re エミサリーSH 600ml"},{c:"220125",n:"Re エミサリーTR 600g"},
    {c:"220138",n:"Re ナチュラルTR 1000g"},{c:"220291",n:"AE クリアジェル 150g"}
  ],
  "シュワルツコフ":[
    {c:"95173",n:"Fプレックスパウダーブリーチ 450g"},{c:"92460",n:"NS-W TG90 1液 400ml"},
    {c:"92462",n:"NS-W 2液 400ml"},{c:"91929",n:"イゴラロイヤル NP12RR 80g"}
  ],
  "ムコタ / ワンストップ":[
    {c:"250413",n:"カーリッシモ ディプロマ 400ml"},{c:"250416",n:"カーリッシモ フレックス 800ml"},
    {c:"70664",n:"ビレゴ マイリッチ 500ml"},{c:"70663",n:"ビレゴ マイリム 500ml"},
    {c:"70672",n:"ビカク Bローション 230ml"},{c:"70644",n:"新ビカク R-TG 1液 400g"},{c:"70645",n:"新ビカク R-TG 2液 400g"}
  ],
  "クオライン / その他":[
    {c:"110492",n:"クオライン OX 2液 800g"},{c:"110490",n:"T280 N2 1液 400g"},
    {c:"30401",n:"マイフォース AD(No.1) 500ml"},{c:"30403",n:"マイフォース AD(No.2) 1000g"},
    {c:"39611",n:"カラーリムーバー 250ml"},{c:"43070",n:"プロステップ オキシ 6% 1L"},
    {c:"1010",n:"ショッパー ビニール (10枚)"},{c:"1011",n:"ショッパー ビニール S (10枚)"},
    {c:"1012",n:"ショッパー ペーパー (10枚)"},{c:"1013",n:"ショッパー ペーパー S (10枚)"}
  ]
};

const BRANDS = Object.keys(PRODUCTS);
const allProducts = () => Object.values(PRODUCTS).flatMap(i => i);

const ls = {
  get: (k, def = {}) => { try { return JSON.parse(localStorage.getItem(k)) ?? def; } catch (e) { return def; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  str: (k) => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } },
  setStr: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} },
  del: (k) => { try { localStorage.removeItem(k); } catch (e) {} },
};

export default function App() {
  const [tab, setTab] = useState("order");
  const [brand, setBrand] = useState(BRANDS[0]);
  const [data, setData] = useState(() => ls.get('porto_data_v3', {}));
  const [alerts, setAlerts] = useState(() => ls.get('porto_alerts_v3', []));
  const [dismissed, setDismissed] = useState([]);
  const [geminiKey, setGeminiKey] = useState(() => ls.str('porto_gemini_key'));
  const [keyInput, setKeyInput] = useState('');
  const [chatMsgs, setChatMsgs] = useState([{role:'bot', text:'こんにちは！在庫や発注のこと、気軽に話しかけてください😊'}]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [alertModal, setAlertModal] = useState(false);
  const [newAlert, setNewAlert] = useState({title:'',body:'',date:'',priority:'normal'});
  const chatBottomRef = useRef(null);

  useEffect(() => { ls.set('porto_data_v3', data); }, [data]);
  useEffect(() => { ls.set('porto_alerts_v3', alerts); }, [alerts]);
  useEffect(() => { chatBottomRef.current?.scrollIntoView({behavior:'smooth'}); }, [chatMsgs, chatLoading]);

  const getF = (c, f) => (data[c] || {})[f] || '';
  const setF = (c, f, v) => setData(prev => ({...prev, [c]: {...(prev[c]||{}), [f]: v}}));

  const saveKey = () => {
    if (!keyInput.trim()) return;
    setGeminiKey(keyInput.trim());
    ls.setStr('porto_gemini_key', keyInput.trim());
    setKeyInput('');
    setChatMsgs(prev => [...prev, {role:'bot', text:'APIキー設定完了！これで話せるようになったよ😊'}]);
  };
  const clearKey = () => { setGeminiKey(''); ls.del('porto_gemini_key'); };

  const activeAlerts = alerts.filter(a => !dismissed.includes(a.id));
  const urgentAlerts = activeAlerts.filter(a => a.priority === 'urgent');

  const invSummary = () => {
    const lines = [];
    Object.entries(PRODUCTS).forEach(([br, items]) => {
      items.forEach(p => {
        const d = data[p.c] || {};
        if (d.stock || d.min || d.order)
          lines.push(`[${br}] ${p.n}：必要在庫=${d.min||'未設定'}, 現在庫=${d.stock||'未入力'}, 発注数=${d.order||'0'}`);
      });
    });
    return lines.length ? lines.join('\n') : 'まだ在庫データが入力されていません。';
  };

  const sendChat = async () => {
    const text = chatInput.trim();
    if (!text || chatLoading) return;
    if (!geminiKey) {
      setChatMsgs(prev => [...prev, {role:'bot', text:'上のAPIキー欄にGeminiのキーを貼って保存してね！'}]);
      return;
    }
    setChatInput('');
    setChatMsgs(prev => [...prev, {role:'user', text}]);
    setChatLoading(true);
    try {
      const sys = `あなたはポルト（美容室3店舗）の在庫・発注管理アシスタントです。\n\n現在の在庫データ：\n${invSummary()}\n\n話し方：敬語不要、自然なトーンで。在庫が少なければ「結構ギリギリだよ！」と。短めにテンポよく。絵文字適度にOK。`;
      const contents = chatMsgs.map(m => ({role: m.role==='bot'?'model':'user', parts:[{text:m.text}]}));
      contents.push({role:'user', parts:[{text}]});
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-lite:generateContent?key=${geminiKey}`, {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({systemInstruction:{parts:[{text:sys}]}, contents})
      });
      const json = await res.json();
      if (json.error) {
        setChatMsgs(prev => [...prev, {role:'bot', text:`エラー: ${json.error.message}`}]);
      } else {
        const reply = json.candidates?.[0]?.content?.parts?.[0]?.text || 'もう一回試してみて！';
        setChatMsgs(prev => [...prev, {role:'bot', text:reply}]);
      }
    } catch (e) {
      setChatMsgs(prev => [...prev, {role:'bot', text:`通信エラー: ${e.message}`}]);
    }
    setChatLoading(false);
  };

  const addAlertFn = () => {
    if (!newAlert.title.trim()) return;
    setAlerts(prev => [{...newAlert, id: Date.now().toString()}, ...prev]);
    setNewAlert({title:'',body:'',date:'',priority:'normal'});
    setAlertModal(false);
  };

  const s = { fontFamily: 'system-ui, sans-serif' };

  return (
    <div style={{...s, background:'#f0f2f7', minHeight:'100vh', padding:'0 0 40px'}}>
      <div style={{background:'#1a1a2e', color:'#fff', padding:'14px 18px', display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12}}>
        <div>
          <div style={{fontSize:11, opacity:0.5, letterSpacing:2, textTransform:'uppercase'}}>Porto Order System</div>
          <div style={{fontSize:18, fontWeight:500, marginTop:2}}>ポルト 発注管理</div>
        </div>
        {urgentAlerts.length > 0 && (
          <div style={{background:'#c0392b', color:'#fff', borderRadius:14, padding:'4px 12px', fontSize:12, cursor:'pointer'}} onClick={() => setTab('alerts')}>
            緊急 {urgentAlerts.length}件
          </div>
        )}
      </div>
      <div style={{maxWidth:900, margin:'0 auto', padding:'0 12px'}}>
        {activeAlerts.length > 0 && tab !== 'alerts' && (
          <div style={{background:'#fff8e1', border:'0.5px solid #f39c12', borderRadius:8, padding:'8px 12px', marginBottom:10, fontSize:13, color:'#b7770d', display:'flex', alignItems:'center', gap:8, cursor:'pointer'}} onClick={() => setTab('alerts')}>
            <span>📢</span>
            {activeAlerts.slice(0,2).map(a => (
              <span key={a.id} style={{background: a.priority==='urgent'?'#fde8e8':'#fff3cd', color: a.priority==='urgent'?'#c0392b':'#856404', padding:'2px 8px', borderRadius:10, fontSize:12}}>{a.title}</span>
            ))}
            {activeAlerts.length > 2 && <span style={{fontSize:12, color:'#999'}}>他{activeAlerts.length-2}件</span>}
          </div>
        )}
        <div style={{display:'flex', background:'#fff', border:'0.5px solid #e0e0e0', borderRadius:12, marginBottom:12, overflow:'hidden'}}>
          {[
            {id:'order', label:'📋 発注入力'},
            {id:'summary', label:'📦 発注一覧'},
            {id:'alerts', label:`🔔 お知らせ${activeAlerts.length > 0 ? ` (${activeAlerts.length})` : ''}`},
            {id:'chat', label:'💬 在庫の話'},
          ].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              flex:1, padding:'10px 4px', border:'none', background:'none', cursor:'pointer',
              fontSize:12, color: tab===t.id ? '#1a1a2e' : '#888',
              fontWeight: tab===t.id ? 500 : 400,
              borderBottom: tab===t.id ? '2px solid #1a1a2e' : '2px solid transparent',
              fontFamily:'system-ui, sans-serif'
            }}>{t.label}</button>
          ))}
        </div>

        {tab === 'order' && (
          <div>
            <div style={{display:'flex', gap:10, marginBottom:12, flexWrap:'wrap'}}>
              {[['注文日','orderDate'],['お届け希望日','deliveryDate']].map(([label,id]) => (
                <div key={id} style={{display:'flex', flexDirection:'column', gap:3}}>
                  <label style={{fontSize:11, color:'#888'}}>{label}</label>
                  <input type="date" id={id} style={{padding:'6px 10px', border:'0.5px solid #ddd', borderRadius:8, fontSize:12}} />
                </div>
              ))}
            </div>
            <div style={{display:'flex', gap:6, marginBottom:10, flexWrap:'wrap'}}>
              {BRANDS.map(b => (
                <button key={b} onClick={() => setBrand(b)} style={{
                  padding:'5px 12px', border:'0.5px solid #ddd', borderRadius:16,
                  background: brand===b ? '#1a1a2e' : '#fff',
                  color: brand===b ? '#fff' : '#666',
                  fontSize:12, cursor:'pointer', fontFamily:'system-ui, sans-serif'
                }}>{b}</button>
              ))}
            </div>
            <div style={{background:'#fff', border:'0.5px solid #e0e0e0', borderRadius:12, overflow:'hidden'}}>
              <div style={{background:'#1a1a2e', color:'#fff', padding:'8px 14px', fontSize:13, fontWeight:500, display:'flex', justifyContent:'space-between'}}>
                <span>{brand}</span><span style={{opacity:0.6, fontSize:11}}>{PRODUCTS[brand].length}品目</span>
              </div>
              <div style={{overflowX:'auto'}}>
                <table style={{width:'100%', borderCollapse:'collapse', fontSize:12}}>
                  <thead>
                    <tr style={{background:'#f5f6fa'}}>
                      <th style={{padding:'6px 10px', textAlign:'left', color:'#888', fontWeight:500, borderBottom:'0.5px solid #eee', width:65}}>品番</th>
                      <th style={{padding:'6px 10px', textAlign:'left', color:'#888', fontWeight:500, borderBottom:'0.5px solid #eee'}}>商品名</th>
                      <th style={{padding:'6px 10px', textAlign:'center', color:'#c87a00', fontWeight:500, borderBottom:'0.5px solid #eee', width:70}}>必要在庫</th>
                      <th style={{padding:'6px 10px', textAlign:'center', color:'#888', fontWeight:500, borderBottom:'0.5px solid #eee', width:70}}>現在庫</th>
                      <th style={{padding:'6px 10px', textAlign:'center', color:'#2d6a2d', fontWeight:500, borderBottom:'0.5px solid #eee', width:70}}>発注数</th>
                      <th style={{padding:'6px 10px', textAlign:'left', color:'#888', fontWeight:500, borderBottom:'0.5px solid #eee', width:100}}>備考</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PRODUCTS[brand].map((p, i) => {
                      const stock = parseInt(getF(p.c,'stock')) || 0;
                      const min = parseInt(getF(p.c,'min')) || 0;
                      const low = min > 0 && stock < min;
                      return (
                        <tr key={p.c} style={{background: low ? '#fde8e8' : i%2===0 ? '#fff' : '#fafbfc'}}>
                          <td style={{padding:'4px 8px', color:'#aaa', borderBottom:'0.5px solid #f0f0f0', fontSize:11}}>{p.c}</td>
                          <td style={{padding:'4px 8px', fontSize:13, borderBottom:'0.5px solid #f0f0f0', color: low ? '#c0392b' : '#333'}}>{low ? '⚠ ' : ''}{p.n}</td>
                          {[['min'],['stock'],['order']].map(([field]) => (
                            <td key={field} style={{padding:'4px 6px', borderBottom:'0.5px solid #f0f0f0', textAlign:'center'}}>
                              <input type="number" min="0" value={getF(p.c, field)}
                                onChange={e => setF(p.c, field, e.target.value)}
                                placeholder="0"
                                style={{width:52, padding:'4px 4px', border:'0.5px solid #ddd', borderRadius:6, fontSize:12, textAlign:'center', background:'#fff', fontFamily:'system-ui'}} />
                            </td>
                          ))}
                          <td style={{padding:'4px 6px', borderBottom:'0.5px solid #f0f0f0'}}>
                            <input type="text" value={getF(p.c,'memo')}
                              onChange={e => setF(p.c, 'memo', e.target.value)}
                              placeholder="メモ"
                              style={{width:'100%', padding:'4px 6px', border:'0.5px solid #ddd', borderRadius:6, fontSize:11, fontFamily:'system-ui'}} />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {tab === 'summary' && (() => {
          const ordered = allProducts().filter(p => parseInt(getF(p.c,'order')) > 0);
          const low = allProducts().filter(p => { const s=parseInt(getF(p.c,'stock')), m=parseInt(getF(p.c,'min')); return m>0&&s<m; });
          return (
            <div>
              <div style={{fontSize:12, color:'#888', padding:'10px 14px', background:'#f5f6fa', borderRadius:8, marginBottom:10, display:'flex', alignItems:'center', gap:12}}>
                印刷は Ctrl+P / Cmd+P で
                <button onClick={() => { if(window.confirm('発注数をリセットしますか？')) { setData(prev => { const n={...prev}; allProducts().forEach(p => { if(n[p.c]) n[p.c].order=''; }); return n; }); }}}
                  style={{padding:'4px 12px', background:'#fde8e8', color:'#c0392b', border:'0.5px solid #f5c6cb', borderRadius:6, cursor:'pointer', fontSize:12, fontFamily:'system-ui'}}>
                  発注数リセット
                </button>
              </div>
              {ordered.length === 0 ? (
                <div style={{textAlign:'center', padding:30, color:'#aaa'}}>発注数が入力された商品がありません</div>
              ) : (
                <div style={{background:'#fff', border:'0.5px solid #e0e0e0', borderRadius:12, overflow:'hidden', marginBottom:12}}>
                  <div style={{background:'#1a1a2e', color:'#fff', padding:'8px 14px', fontSize:13, fontWeight:500}}>発注リスト（{ordered.length}品目）</div>
                  <table style={{width:'100%', borderCollapse:'collapse', fontSize:13}}>
                    <thead><tr style={{background:'#f5f6fa'}}>
                      <th style={{padding:'8px 12px', textAlign:'left', color:'#888', fontWeight:500, borderBottom:'0.5px solid #eee', width:65}}>品番</th>
                      <th style={{padding:'8px 12px', textAlign:'left', color:'#888', fontWeight:500, borderBottom:'0.5px solid #eee'}}>商品名</th>
                      <th style={{padding:'8px 12px', textAlign:'center', color:'#c87a00', fontWeight:500, borderBottom:'0.5px solid #eee', width:70}}>必要在庫</th>
                      <th style={{padding:'8px 12px', textAlign:'center', color:'#888', fontWeight:500, borderBottom:'0.5px solid #eee', width:70}}>現在庫</th>
                      <th style={{padding:'8px 12px', textAlign:'center', color:'#2d6a2d', fontWeight:500, borderBottom:'0.5px solid #eee', width:70}}>発注数</th>
                      <th style={{padding:'8px 12px', textAlign:'left', color:'#888', fontWeight:500, borderBottom:'0.5px solid #eee'}}>備考</th>
                    </tr></thead>
                    <tbody>
                      {ordered.map((p,i) => (
                        <tr key={p.c} style={{background: i%2===0?'#fff':'#fafbfc'}}>
                          <td style={{padding:'7px 12px', color:'#aaa', fontSize:11, borderBottom:'0.5px solid #f0f0f0'}}>{p.c}</td>
                          <td style={{padding:'7px 12px', borderBottom:'0.5px solid #f0f0f0'}}>{p.n}</td>
                          <td style={{padding:'7px 12px', textAlign:'center', borderBottom:'0.5px solid #f0f0f0'}}>{getF(p.c,'min')||'-'}</td>
                          <td style={{padding:'7px 12px', textAlign:'center', borderBottom:'0.5px solid #f0f0f0'}}>{getF(p.c,'stock')||'-'}</td>
                          <td style={{padding:'7px 12px', textAlign:'center', fontWeight:600, color:'#2d6a2d', fontSize:14, borderBottom:'0.5px solid #f0f0f0'}}>{getF(p.c,'order')}</td>
                          <td style={{padding:'7px 12px', color:'#888', fontSize:12, borderBottom:'0.5px solid #f0f0f0'}}>{getF(p.c,'memo')}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {low.length > 0 && (
                <div style={{background:'#fff', border:'0.5px solid #f5c6cb', borderRadius:12, overflow:'hidden'}}>
                  <div style={{background:'#8b0000', color:'#fff', padding:'8px 14px', fontSize:13, fontWeight:500}}>在庫不足（{low.length}品目）</div>
                  <table style={{width:'100%', borderCollapse:'collapse', fontSize:13}}>
                    <thead><tr style={{background:'#fde8e8'}}>
                      <th style={{padding:'7px 12px', textAlign:'left', color:'#888', fontWeight:500, borderBottom:'0.5px solid #f5c6cb'}}>商品名</th>
                      <th style={{padding:'7px 12px', textAlign:'center', color:'#888', fontWeight:500, borderBottom:'0.5px solid #f5c6cb', width:80}}>現在庫</th>
                      <th style={{padding:'7px 12px', textAlign:'center', color:'#888', fontWeight:500, borderBottom:'0.5px solid #f5c6cb', width:80}}>必要数</th>
                    </tr></thead>
                    <tbody>
                      {low.map((p,i) => (
                        <tr key={p.c} style={{background: i%2===0?'#fff':'#fafbfc'}}>
                          <td style={{padding:'7px 12px', borderBottom:'0.5px solid #f0f0f0'}}>{p.n}</td>
                          <td style={{padding:'7px 12px', textAlign:'center', borderBottom:'0.5px solid #f0f0f0', color:'#c0392b', fontWeight:600}}>{getF(p.c,'stock')}</td>
                          <td style={{padding:'7px 12px', textAlign:'center', borderBottom:'0.5px solid #f0f0f0'}}>{getF(p.c,'min')}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          );
        })()}

        {tab === 'alerts' && (
          <div>
            <button onClick={() => setAlertModal(true)} style={{padding:'8px 18px', background:'#1a1a2e', color:'#fff', border:'none', borderRadius:8, cursor:'pointer', fontSize:13, marginBottom:12, fontFamily:'system-ui'}}>
              ＋ お知らせを追加
            </button>
            {alerts.length === 0 ? (
              <div style={{textAlign:'center', padding:30, color:'#aaa'}}>お知らせはありません</div>
            ) : alerts.map(a => {
              const dis = dismissed.includes(a.id);
              return (
                <div key={a.id} style={{background:'#fff', border:`0.5px solid ${a.priority==='urgent'?'#f5c6cb':a.priority==='important'?'#ffc107':'#e0e0e0'}`, borderRadius:12, padding:'12px 14px', marginBottom:8, opacity: dis ? 0.5 : 1}}>
                  <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start'}}>
                    <div style={{flex:1}}>
                      <div style={{display:'flex', alignItems:'center', gap:6, marginBottom:6}}>
                        <span style={{fontSize:11, padding:'2px 8px', borderRadius:10, fontWeight:500, background: a.priority==='urgent'?'#fde8e8':a.priority==='important'?'#fff3cd':'#f5f5f5', color: a.priority==='urgent'?'#c0392b':a.priority==='important'?'#856404':'#666'}}>
                          {a.priority==='urgent'?'緊急':a.priority==='important'?'重要':'通常'}
                        </span>
                        {a.date && <span style={{fontSize:11, color:'#999'}}>期限: {a.date}</span>}
                      </div>
                      <div style={{fontWeight:500, fontSize:14, marginBottom:4}}>{a.title}</div>
                      {a.body && <div style={{fontSize:13, color:'#666', lineHeight:1.5}}>{a.body}</div>}
                    </div>
                    <div style={{display:'flex', gap:6, marginLeft:10}}>
                      {!dis && <button onClick={() => setDismissed(p=>[...p,a.id])} style={{padding:'4px 10px', background:'#f5f5f5', border:'0.5px solid #ddd', borderRadius:6, cursor:'pointer', fontSize:11, fontFamily:'system-ui'}}>確認</button>}
                      <button onClick={() => setAlerts(p=>p.filter(x=>x.id!==a.id))} style={{padding:'4px 10px', background:'#fde8e8', color:'#c0392b', border:'0.5px solid #f5c6cb', borderRadius:6, cursor:'pointer', fontSize:11, fontFamily:'system-ui'}}>削除</button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {tab === 'chat' && (
          <div>
            <div style={{background:'#f5f6fa', border:'0.5px solid #e0e0e0', borderRadius:12, padding:'14px 16px', marginBottom:12}}>
              <div style={{fontSize:13, fontWeight:500, marginBottom:4}}>Gemini API キー設定</div>
              <div style={{fontSize:12, color:'#888', marginBottom:8}}>
                <a href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer" style={{color:'#1a73e8'}}>Google AI Studio</a> で無料取得 → ここに貼るだけ
              </div>
              <div style={{display:'flex', gap:8, alignItems:'center'}}>
                <input type="password" value={keyInput}
                  onChange={e => setKeyInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && saveKey()}
                  placeholder="AIza... を貼り付けてEnterか保存ボタン"
                  style={{flex:1, padding:'7px 10px', border:'0.5px solid #ddd', borderRadius:8, fontSize:13, fontFamily:'system-ui'}} />
                <button onClick={saveKey} style={{padding:'7px 14px', background:'#1a1a2e', color:'#fff', border:'none', borderRadius:8, cursor:'pointer', fontSize:12, fontFamily:'system-ui'}}>保存</button>
                <button onClick={clearKey} style={{padding:'7px 12px', background:'#fff', border:'0.5px solid #ddd', borderRadius:8, cursor:'pointer', fontSize:12, fontFamily:'system-ui'}}>クリア</button>
              </div>
              <div style={{fontSize:12, marginTop:6, color: geminiKey ? '#2d6a2d' : '#888'}}>
                {geminiKey ? '✓ キー設定済み — チャット利用可能' : 'キー未設定 — 上に貼り付けて保存してください'}
              </div>
            </div>
            <div style={{background:'#fff', border:'0.5px solid #e0e0e0', borderRadius:12, padding:'12px 14px'}}>
              <div style={{display:'flex', flexDirection:'column', gap:10, maxHeight:380, overflowY:'auto', marginBottom:10}}>
                {chatMsgs.map((m, i) => (
                  <div key={i} style={{display:'flex', flexDirection: m.role==='user'?'row-reverse':'row', gap:8, alignItems:'flex-start'}}>
                    {m.role === 'bot' && (
                      <div style={{width:30, height:30, borderRadius:'50%', background:'#1a1a2e', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontSize:13, flexShrink:0}}>✦</div>
                    )}
                    <div style={{maxWidth:'72%', padding:'9px 13px',
                      borderRadius: m.role==='user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                      background: m.role==='user' ? '#1a1a2e' : '#f5f6fa',
                      color: m.role==='user' ? '#fff' : '#333',
                      fontSize:13, lineHeight:1.6, whiteSpace:'pre-wrap',
                      border: '0.5px solid ' + (m.role==='user' ? '#1a1a2e' : '#e0e0e0')}}>
                      {m.text}
                    </div>
                  </div>
                ))}
                {chatLoading && (
                  <div style={{display:'flex', gap:8, alignItems:'flex-start'}}>
                    <div style={{width:30, height:30, borderRadius:'50%', background:'#1a1a2e', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontSize:13}}>✦</div>
                    <div style={{padding:'9px 16px', background:'#f5f6fa', borderRadius:'14px 14px 14px 4px', border:'0.5px solid #e0e0e0'}}>
                      <span style={{display:'inline-flex', gap:4}}>
                        {[0,1,2].map(n => <span key={n} style={{width:7, height:7, borderRadius:'50%', background:'#aaa', display:'inline-block', animation:`blink 1.2s ${n*0.2}s infinite`}} />)}
                      </span>
                    </div>
                  </div>
                )}
                <div ref={chatBottomRef} />
              </div>
              <div style={{display:'flex', gap:6, flexWrap:'wrap', marginBottom:10}}>
                {['足りてないもの確認して','今日発注すべきものある？','在庫少ないの教えて','最近よく使うカラー剤って何？'].map(s => (
                  <button key={s} onClick={() => setChatInput(s)} style={{padding:'5px 11px', border:'0.5px solid #ddd', borderRadius:16, background:'#f5f6fa', color:'#666', fontSize:12, cursor:'pointer', fontFamily:'system-ui', whiteSpace:'nowrap'}}>{s}</button>
                ))}
              </div>
              <div style={{display:'flex', gap:8, alignItems:'center'}}>
                <input value={chatInput} onChange={e => setChatInput(e.target.value)}
                  onKeyDown={e => e.key==='Enter' && sendChat()}
                  placeholder="気軽に話しかけてみて…"
                  style={{flex:1, padding:'9px 14px', border:'0.5px solid #ddd', borderRadius:20, fontSize:13, fontFamily:'system-ui', outline:'none'}} />
                <button onClick={sendChat} disabled={chatLoading || !chatInput.trim()}
                  style={{width:36, height:36, borderRadius:'50%', background: chatInput.trim() ? '#1a1a2e' : '#ddd', color:'#fff', border:'none', cursor: chatInput.trim() ? 'pointer' : 'default', fontSize:16, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0}}>↑</button>
              </div>
            </div>
          </div>
        )}
      </div>

      {alertModal && (
        <div style={{position:'fixed', inset:0, background:'rgba(0,0,0,0.45)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:1000, padding:20}}>
          <div style={{background:'#fff', borderRadius:16, padding:24, width:'100%', maxWidth:420, boxShadow:'0 20px 60px rgba(0,0,0,0.3)'}}>
            <div style={{fontSize:15, fontWeight:500, marginBottom:16}}>お知らせを追加</div>
            {[['タイトル *','title','text','例：アディクシー 9-SA 確認して！'],['内容','body','textarea','詳細メモ…']].map(([label, field, type, ph]) => (
              <div key={field} style={{marginBottom:12}}>
                <label style={{fontSize:12, color:'#888', display:'block', marginBottom:4}}>{label}</label>
                {type === 'textarea' ? (
                  <textarea value={newAlert[field]} onChange={e => setNewAlert(p=>({...p,[field]:e.target.value}))} placeholder={ph} rows={3}
                    style={{width:'100%', padding:'8px 10px', border:'0.5px solid #ddd', borderRadius:8, fontSize:13, fontFamily:'system-ui', resize:'vertical', boxSizing:'border-box'}} />
                ) : (
                  <input type="text" value={newAlert[field]} onChange={e => setNewAlert(p=>({...p,[field]:e.target.value}))} placeholder={ph}
                    style={{width:'100%', padding:'8px 10px', border:'0.5px solid #ddd', borderRadius:8, fontSize:13, fontFamily:'system-ui', boxSizing:'border-box'}} />
                )}
              </div>
            ))}
            <div style={{display:'flex', gap:10, marginBottom:16}}>
              <div style={{flex:1}}>
                <label style={{fontSize:12, color:'#888', display:'block', marginBottom:4}}>期限</label>
                <input type="date" value={newAlert.date} onChange={e => setNewAlert(p=>({...p,date:e.target.value}))} style={{width:'100%', padding:'8px 10px', border:'0.5px solid #ddd', borderRadius:8, fontSize:13, boxSizing:'border-box'}} />
              </div>
              <div style={{flex:1}}>
                <label style={{fontSize:12, color:'#888', display:'block', marginBottom:4}}>重要度</label>
                <select value={newAlert.priority} onChange={e => setNewAlert(p=>({...p,priority:e.target.value}))} style={{width:'100%', padding:'8px 10px', border:'0.5px solid #ddd', borderRadius:8, fontSize:13, fontFamily:'system-ui', boxSizing:'border-box'}}>
                  <option value="normal">通常</option>
                  <option value="important">重要</option>
                  <option value="urgent">緊急</option>
                </select>
              </div>
            </div>
            <div style={{display:'flex', gap:10, justifyContent:'flex-end'}}>
              <button onClick={() => setAlertModal(false)} style={{padding:'9px 18px', background:'#f5f5f5', border:'0.5px solid #ddd', borderRadius:8, cursor:'pointer', fontSize:13, fontFamily:'system-ui'}}>キャンセル</button>
              <button onClick={addAlertFn} style={{padding:'9px 20px', background:'#1a1a2e', color:'#fff', border:'none', borderRadius:8, cursor:'pointer', fontSize:13, fontWeight:500, fontFamily:'system-ui'}}>追加する</button>
            </div>
          </div>
        </div>
      )}
      <style>{`@keyframes blink { 0%,80%,100%{opacity:0.3} 40%{opacity:1} }`}</style>
    </div>
  );
}
