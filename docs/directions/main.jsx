import React,{useState,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import JoinMachine from '../../src/visualizations/JoinMachine'
import {Press,Rails,Cafe} from './art'
import './style.css'
import './story.css'
import './flora.css'
function Wordmark(){
 return <><svg aria-hidden="true" viewBox="0 0 64 58" width="52" height="48" fill="currentColor">
 <path d="M6 24h41v5h5c13 0 12 18-2 18h-9c-4 4-8 5-14 5C13 52 6 43 6 24Zm40 10-2 8h6c6 0 7-8 1-8Z" fillRule="evenodd"/>
 <path d="M2 53h51q-3 5-10 5H12q-8 0-10-5"/>
 <g stroke="currentColor" strokeWidth="6" strokeLinecap="round"><path d="M16 17v-4m11 4V8m11 9V3"/></g>
 </svg>DataSpark</>
}
import {flushSync} from 'react-dom'
function Slip(){return <div className="order"><span>FLORA / 101</span><b>Alex · $100</b></div>}
const styles=['Printworks','Switchyard','Café Flora'], pages=['Home','Dashboard','Course map','Lesson']
const titles=['SQL order of execution','Three-valued logic','Grouping & aggregation','Subqueries vs basic joins','Window functions','Running calculations','Recursive queries','Pivoting data','Query plans','Normalisation','Indexes','Star vs snowflake','OLTP vs OLAP','StreamCore challenge']
const questions=['Which runs first, WHERE or SELECT?','Does NULL = NULL return true?','How many groups do A, A, B form?','Why can three orders make four rows?','Which ranking function skips numbers after ties?','What function reads the previous row?','What stops a recursive query?','How can months become columns?','What reveals a full table scan?','Where should a customer address live?','What speeds up frequent ID lookups?','Which schema splits dimension tables?','Which system suits a weekly sales report?','How would you count paying viewers?']
const answers=['WHERE filters before SELECT projects columns.','It returns UNKNOWN. Use IS NULL to check for missing values.','Two. Repeated keys belong to the same group.','','RANK skips numbers. DENSE_RANK does not.','LAG with an explicit window order.','A stopping condition that leaves no new rows.','Group by year and sum a CASE for each month.','Read the query plan with EXPLAIN.','Store it once against the customer when only their current address matters.','An index on the lookup key can avoid scanning the table.','A snowflake schema.','OLAP is designed for analytical queries.','Define the reporting period and count distinct viewer IDs with eligible payments.']
const num=n=>String(n+1).padStart(2,'0')
const locationState=()=>/^#[0123]\/[0123]$/.test(location.hash)?location.hash.slice(1).split('/').map(Number):[3,0]
function Ledger({run,solved,go,openMap}){
 const {step,alternate,total,rows,prediction}=run
 const heading=solved?'Books balanced.':alternate?(step===3?'Your turn at the till.':'Where’s James?'):step===3?'An extra $100.':step===2?'Two payments, three rows.':step?'One payment, two rows.':'The closing shift.'
 const cue=solved?'You separated $130 in payments from $230 in joined rows. Next, rank the orders without losing a single sale.':step===3?(alternate?'Try a fresh pair of orders without the press. Can you reconcile Mia and Leo’s bill?':'Alex’s payment appeared twice. Try a buyer with no club and see what survives.'):prediction===null?(alternate?'James has no membership. Predict what the join will do with his order.':'The till says $450. The report says $550. Follow Alex’s receipt to the membership list.'):(step?'Your prediction is locked in for this round. Feed ':'Prediction selected. Feed ')+['Alex','Sarah','James'][step]+' next.'
 return <section className="shift">
   <div className="dispatch"><small>CAFÉ FLORA　/　SQL 04</small>
    <h1>{heading}</h1><p>{cue}</p>
    <a className="cta" href={go(solved?2:3)} onClick={()=>{if(solved)openMap(4)}}>{solved?'Explore window functions':step||prediction!==null||alternate?'Resume at the press':'Start the investigation'} →</a>
   </div>
   <div className="counter">
    <div className="sheet">
     <div className="ledgerHead">Café Flora <small>{alternate?'B / NO MATCH':'A / TWO CLUBS'}</small></div>
     <div className="paperRow"><span>ORDER</span><span>PAID</span><span>ROWS</span></div>
     {['Alex','Sarah','James'].map((name,i)=><div key={i} className="paperRow"><span>{101+i}　{name}</span><b>${[100,150,200][i]}</b><b>{i<step?(i===0&&!alternate?2:1):'—'}</b></div>)}
     <div className="paperRow foot"><span>JOINED SO FAR</span><b>${total}</b><b>{rows}</b></div>
     <small>{step} of 3 orders fed · this session</small>
    </div>
    <Slip/>
   </div>
   <div className="beats">{['Predict','Feed the press','Check no match','Reconcile'].map((s,i)=><span key={s} className={i< (solved?4:alternate?step===3?3:2:prediction!==null?1:0)?'past':''}>{num(i)}　{s}</span>)}</div>
   <footer><a href={go(0)}>← Café entrance</a><a href={go(2)} onClick={()=>openMap(3)}>Browse the SQL menu →</a></footer>
 </section>
}
function Contents({pick,choose,titles,solved}){
 return <div className="contents index">
 {titles.map((title,i)=><React.Fragment key={title}>
 {[0,4,9,13].includes(i)&&<h3>{({0:'Foundations',4:'Advanced SQL',9:'Database design',13:'Capstone'})[i]}</h3>}
 <button aria-pressed={pick===i} onClick={()=>{choose(i);if(innerWidth<=850)document.querySelector('.focus').scrollIntoView({block:'center'})}}>
 <b>{num(i)}</b>{title}<span/>{i===3&&solved?'✓':pick===i?'→':''}</button>
 </React.Fragment>)}
 </div>
}
function App(){
 const [run,setRun]=useState({step:0,alternate:false,total:0,rows:0,prediction:null})
 const [solved,markSolved]=useState(false)
 const choose=i=>{select(i);reveal(false)}
 const [[mode=3,p=0],setRoute]=useState(locationState)
 const hybrid=mode===3
 const t=hybrid?2:mode
 const [on,toggle]=useState(false),[pick,select]=useState(3),[answer,reveal]=useState(false)
 useEffect(()=>{const change=()=>{const next=locationState()
 const paint=()=>{flushSync(()=>{setRoute(next);reveal(false);toggle(false)});window.scrollTo(0,0)}
 if(document.startViewTransition&&next[0]===3&&!matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(paint)
 else paint()};addEventListener('hashchange',change);return()=>removeEventListener('hashchange',change)},[])
 const go=i=>'#'+mode+'/'+i
 const Art=[Press,Rails,Cafe][t]
 const next=(i,label)=><a className="cta" href={go(i)}>{label} <span>↗</span></a>
 const index=<div className="index">{titles.map((name,i)=><React.Fragment key={i}>{[0,4,9,13].includes(i)&&<h3>{({0:'Foundations',4:'Advanced SQL',9:'Database design',13:'Capstone'})[i]}</h3>}<button aria-pressed={pick===i} onClick={()=>{select(i);reveal(false);if(innerWidth<=850)document.querySelector('.focus').scrollIntoView({block:'center'})}}><b>{num(i)}</b>{name}<em>{i<3?'✓':i===3?'◆':''}</em></button></React.Fragment>)}</div>
 const hero=<><div className="copy"><small>{['Hands-on SQL · Experiment 01','SQL / LINE 04   +   LEFT JOIN','A short story in SQL · No. 01'][t]}</small>
 <h1>{[<>One sale.<br/><i>Two tickets?</i></>,<>Follow<br/>the <i>row.</i></>,<>{hybrid?<>Find the<br/></>:<>The curious<br/>case of the<br/></>}<i>extra $100.</i></>][t]}</h1>
 <p>{['Alex spent $100 and belongs to two clubs. What happens when we match the sale to both memberships?','An order enters the junction. Two memberships are waiting. Trace the data before you write the query.','Café Flora closed with $450 in the till. The report says $550. One regular has two club cards. Can you find the mistake?'][t]}</p>
 {next(3,['Try the press','Enter the lab','Investigate the bill'][t])}</div>
 <figure><Art on={on}/><figcaption><button className="lever" aria-pressed={on} onClick={()=>toggle(!on)}>{on?'↺ Reset':['Print both tickets','⑂ Add Silver','+ Add the Silver card'][t]}</button><span role="status">{on?'2 rows · $200 reported · $100 paid':'1 order · $100 paid'}</span></figcaption></figure></>
 const resume=<>{hybrid&&<Slip/>}<small>SQL · 04 / 14</small><h2>{['The Join Machine','Junction 04','Café Flora’s closing shift'][t]}</h2><p>{['Last time you counted three payments. Now find out why the report counts four.','You grouped orders by buyer. Follow order 101 to see what changes when the track splits.','You left Alex’s receipt on the counter. Find out why $450 in sales turned into $550 on the report.'][t]}</p>{next(3,'Resume experiment')}</>
 const recap=<div className="recap"><small>Quick recall</small><h3>Three orders. Two buyers. What does COUNT(*) return?</h3><button className="line" onClick={()=>reveal(!answer)}>{answer?'3 rows. Use COUNT(DISTINCT buyer_id) for 2 buyers.':'Check your answer ↗'}</button></div>
 const track=<div className="track">{titles.map((x,i)=><button key={x} title={x} aria-label={x} onClick={()=>{select(i);reveal(false);location.hash=go(2)}}>{i<3?'✓':num(i)}</button>)}</div>
 return <div className={hybrid?'theme t0 blend scene'+p:'theme t'+t}>
 <aside hidden={!location.search.includes('compare')}><strong>DESIGN PREVIEW</strong>{[...styles,"DataSpark"].map((v,i)=><a key={i} href={'#'+i+'/'+p} aria-current={mode===i?'true':undefined}>{i===3?'Café edition':'ABC'[i]+' · '+v}</a>)}</aside>
 <header><a className="brand" href={go(0)}><Wordmark/></a><nav>{pages.map((s,i)=><a key={s} href={go(i)} aria-current={i===p?'page':undefined}>{s}</a>)}</nav></header>
 <main key="main">
 {p===0&&<><section className="hero">{hybrid?<><div className="copy">
 <small>CAFÉ FLORA　 /　 CLOSING TIME</small>
 <h1>{on?<>One sale.<br/><i>Two cards.</i></>:<>Find the<br/><i>extra $100.</i></>}</h1>
 <p aria-live="polite">{on?'Alex paid once. He belongs to two clubs. Follow order 101 into the press and predict how many rows it prints.':'It’s closing time. There’s $450 in the till, but the club report says $550. One receipt has a clue.'}</p>
 {on?next(3,'Follow order 101'):<button className="cta" onClick={()=>toggle(true)}>Inspect the receipt <span>↗</span></button>}
 </div><figure className={'still '+(on?'closeup':'')}><Cafe on={false}/><div className="steam"><i/><i/><i/></div>
 <div className="evidence"><Slip/>{on&&<div className="cards"><b>Gold</b><b>Silver</b></div>}</div>
 <figcaption><button className="lever" aria-pressed={on} onClick={()=>toggle(!on)}>{on?'↺ Back to the till':'Turn over the receipt　↻'}</button></figcaption></figure></>:hero}</section><footer>SQL foundations · Lesson 04<a href={go(1)}>Open the café ledger →</a></footer></>}
 {p===1&&hybrid&&<Ledger run={run} solved={solved} go={go} openMap={choose}/>}
 {p===1&&!hybrid&&<><div className="title"><small>Sample progress · 3 of 14 complete</small><h1>{['On the bench','Your next stop','Back at the café'][t]}</h1></div>
 <section className="desk"><article>{resume}</article>{t===1?<Rails on/>:t===2?<Cafe on/>:<Press on/>}{recap}</section>
 <footer>SQL · Foundations<a href={go(2)}>Open the full syllabus →</a></footer>{track}</>}
 {p===2&&<><div className="title"><small>14 lessons · 4 chapters · SQL</small><h1>{['SQL workshop','The SQL line','SQL à la carte'][t]}</h1></div>
 <section className="map">{hybrid?<Contents pick={pick} titles={titles} solved={solved} choose={choose}/>:index}<article className="focus" key={pick}>{hybrid&&pick===3&&<Slip/>}<small>SQL / {num(pick)} · {pick===3?solved?'Solved':'Current lesson':'Preview'}</small>{hybrid&&<h3>{titles[pick]}</h3>}<h2>{questions[pick]}</h2>
 {pick===3?<><p>Work the press, compare the receipts and reconcile an unfamiliar bill.</p>{next(3,'Run the Join Machine')}</>:<><button className="line" onClick={()=>reveal(!answer)}>{answer?'Hide answer':'Reveal answer'} ↗</button>{answer&&<p>{answers[pick]}</p>}</>}
 <div className="pager"><button disabled={!pick} onClick={()=>{select(pick-1);reveal(false)}}>← Previous</button><button disabled={pick===13} onClick={()=>{select(pick+1);reveal(false)}}>Next →</button></div></article></section></>}
 {<div hidden={p!==3}><section className="lesson"><article><a href={go(2)}>← SQL / 04</a><h2>{['Work the press.','Trace the split.','Did Alex pay twice?'][t]}</h2><p>{['Keep an eye on the order numbers. Which ticket appears twice?','Trace #101 from orders to memberships. Count the rows leaving the junction.','Follow the order number through each print. Does a new row mean another payment?'][t]}</p><details><summary>Need a hint?</summary>One order can match more than one club. A missing match leaves the order intact.</details></article><JoinMachine onProgress={setRun} onSolved={()=>markSolved(true)}/></section>
 {hybrid&&<section className="trace"><div><small>SQL / 04 · Replay order 101</small><h2>Follow the $100.</h2><p>Alex paid once. Toggle the second membership to see how the club report changes.</p>
 <button className="lever" aria-pressed={on} onClick={()=>toggle(!on)}>{on?'Remove Silver':'Connect Silver'}</button>
 <p role="status">Till $450 · Report {on?'$550 · $100 too high':'$450 · balanced'}</p>
 </div><div className="bill"><h3>Café Flora</h3><small>CLUB REPORT　/　101</small><p>Gold <b>$100</b></p>{on&&<p className="silver">Silver <b>$100</b></p>}<p>Reported <b>{on?'$200':'$100'}</b></p><small>ACTUALLY PAID　 $100</small></div></section>}<footer><a href={go(1)}>← Dashboard</a><a href={go(2)} onClick={()=>{select(4);reveal(false)}}>Next · Window functions →</a></footer></div>}
 </main></div>
}
createRoot(document.getElementById('root')).render(<App/>)
