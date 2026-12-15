import React,{useState,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import JoinMachine from '../../src/visualizations/JoinMachine'
import {Press,Rails,Cafe} from './art'
import './style.css'
import './story.css'
import {flushSync} from 'react-dom'
function Slip(){return <div className="order"><span>FLORA / 101</span><b>Alex · $100</b></div>}
const styles=['Printworks','Switchyard','Café Flora'], pages=['Home','Dashboard','Course map','Lesson']
const titles=['SQL order of execution','Three-valued logic','Grouping & aggregation','Subqueries vs basic joins','Window functions','Running calculations','Recursive queries','Pivoting data','Query plans','Normalisation','Indexes','Star vs snowflake','OLTP vs OLAP','StreamCore challenge']
const questions=['Which runs first, WHERE or SELECT?','Does NULL = NULL return true?','How many groups do A, A, B form?','Why can three orders make four rows?','Which ranking function skips numbers after ties?','What function reads the previous row?','What stops a recursive query?','How can months become columns?','What reveals a full table scan?','Where should a customer address live?','What speeds up frequent ID lookups?','Which schema splits dimension tables?','Which system suits a weekly sales report?','How would you count paying viewers?']
const answers=['WHERE filters before SELECT projects columns.','It returns UNKNOWN. Use IS NULL to check for missing values.','Two. Repeated keys belong to the same group.','','RANK skips numbers. DENSE_RANK does not.','LAG with an explicit window order.','A stopping condition that leaves no new rows.','Group by year and sum a CASE for each month.','Read the query plan with EXPLAIN.','Store it once against the customer when only their current address matters.','An index on the lookup key can avoid scanning the table.','A snowflake schema.','OLAP is designed for analytical queries.','Define the reporting period and count distinct viewer IDs with eligible payments.']
const num=n=>String(n+1).padStart(2,'0')
const locationState=()=>/^#[0123]\/[0123]$/.test(location.hash)?location.hash.slice(1).split('/').map(Number):[3,0]
function App(){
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
 <figure><Art on={on}/><figcaption><button className="lever" aria-pressed={on} onClick={()=>toggle(!on)}>{on?'↺ Reset':['✳ Print both tickets','⑂ Connect Silver','+ Add the Silver card'][t]}</button><span role="status">{on?'2 rows · $200 reported · $100 paid':'1 order · $100 paid'}</span></figcaption></figure></>
 const resume=<>{hybrid&&<Slip/>}<small>SQL · 04 / 14</small><h2>{['The Join Machine','Junction 04','Café Flora’s closing shift'][t]}</h2><p>{['Last time you counted three payments. Now find out why the report counts four.','You grouped orders by buyer. Follow order 101 to see what changes when the track splits.','You left Alex’s receipt on the counter. Find out why $450 in sales turned into $550 on the report.'][t]}</p>{next(3,'Resume experiment')}</>
 const recap=<div className="recap"><small>Quick recall</small><h3>Three orders. Two buyers. What does COUNT(*) return?</h3><button className="line" onClick={()=>reveal(!answer)}>{answer?'3 rows. Use COUNT(DISTINCT buyer_id) for 2 buyers.':'Check your answer ↗'}</button></div>
 const track=<div className="track">{titles.map((x,i)=><button key={x} title={x} aria-label={x} onClick={()=>{select(i);reveal(false);location.hash=go(2)}}>{i<3?'✓':num(i)}</button>)}</div>
 return <div className={hybrid?'theme t0 blend scene'+p:'theme t'+t}>
 <aside><strong>DESIGN PREVIEW</strong>{[...styles,"DataSpark"].map((v,i)=><a key={i} href={'#'+i+'/'+p} aria-current={mode===i?'true':undefined}>{i===3?'✳ DataSpark':'ABC'[i]+' · '+v}</a>)}</aside>
 <header><a className="brand" href={go(0)}><span>{['✳','⟐','✤'][hybrid?0:t]}</span> DataSpark</a><nav>{pages.map((s,i)=><a key={s} href={go(i)} aria-current={i===p?'page':undefined}>{s}</a>)}</nav></header>
 <main key="main">
 {p===0&&<><section className="hero">{hybrid?<><div className="copy">
 <small>CAFÉ FLORA　 /　 9:04 PM</small>
 <h1>{on?<>One sale.<br/><i>Two cards.</i></>:<>Find the<br/><i>extra $100.</i></>}</h1>
 <p aria-live="polite">{on?'Alex paid once. His receipt lists two clubs. Follow order 101 into the press and predict how many rows it prints.':'It’s closing time. There’s $450 in the till, but the club report says $550. One receipt has a clue.'}</p>
 {on?next(3,'Follow order 101'):<button className="cta" onClick={()=>toggle(true)}>Inspect the receipt <span>↗</span></button>}
 </div><figure className={'still '+(on?'closeup':'')}><Cafe on={false}/><div className="steam"><i/><i/><i/></div>
 <div className="evidence"><Slip/>{on&&<div className="cards"><b>✳ Gold</b><b>✳ Silver</b></div>}</div>
 <figcaption><button className="lever" aria-pressed={on} onClick={()=>toggle(!on)}>{on?'↺ Back to the till':'Look closer　+'}</button></figcaption></figure></>:hero}</section><footer>01 / 04 · SQL foundations<a href={go(1)}>Explore a sample workspace →</a></footer></>}
 {p===1&&<><div className="title"><small>Sample progress · 3 of 14 complete</small><h1>{['On the bench','Your next stop','Back at the café'][t]}</h1></div>
 <section className="desk"><article>{resume}</article>{t===1?<Rails on/>:t===2?<Cafe on/>:<Press on/>}{recap}</section>
 <footer>SQL · Foundations<a href={go(2)}>Open the full syllabus →</a></footer>{track}</>}
 {p===2&&<><div className="title"><small>14 lessons · 4 chapters · Sample progress</small><h1>{['SQL workshop','The SQL line','SQL fieldwork'][t]}</h1></div>
 <section className="map">{index}<article className="focus" key={pick}>{hybrid&&pick===3&&<Slip/>}<small>SQL / {num(pick)} · {pick<3?'Review':pick===3?'Current lesson':'Preview'}</small><h2>{questions[pick]}</h2>
 {pick===3?<><p>Work the press, compare the receipts and reconcile an unfamiliar bill.</p>{next(3,'Run the Join Machine')}</>:<><button className="line" onClick={()=>reveal(!answer)}>{answer?'Hide answer':'Reveal answer'} ↗</button>{answer&&<p>{answers[pick]}</p>}</>}
 <div className="pager"><button disabled={!pick} onClick={()=>{select(pick-1);reveal(false)}}>← Previous</button><button disabled={pick===13} onClick={()=>{select(pick+1);reveal(false)}}>Next →</button></div></article></section></>}
 {<div hidden={p!==3}><section className="lesson"><article><a href={go(2)}>← SQL / 04</a><h2>{['Work the press.','Trace the split.','Did Alex pay twice?'][t]}</h2><p>{['Keep an eye on the order numbers. Which ticket appears twice?','Trace #101 from orders to memberships. Count the rows leaving the junction.','Order 101 is in the tray. Alex paid $100. Choose a row count, then feed his order.'][t]}</p><details><summary>Need a hint?</summary>One order can match more than one club. A missing match leaves the order intact.</details></article><JoinMachine/></section>
 {hybrid&&<section className="trace"><div><small>SQL / 04 · Replay order 101</small><h2>Follow the $100.</h2><p>Alex paid once. Toggle the second membership to see how the club report changes.</p>
 <button className="lever" aria-pressed={on} onClick={()=>toggle(!on)}>{on?'Remove Silver':'Connect Silver'}</button>
 <p role="status">Till $450 · Report {on?'$550 · $100 too high':'$450 · balanced'}</p>
 </div><Rails on={on}/></section>}<footer><a href={go(1)}>← Dashboard</a><a href={go(2)} onClick={()=>{select(4);reveal(false)}}>Next · Window functions →</a></footer></div>}
 </main></div>
}
createRoot(document.getElementById('root')).render(<App/>)
