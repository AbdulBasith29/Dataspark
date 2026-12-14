import React from 'react'
const ink='#142b55', paper='#fff4d5'
export function Press({on}){
 return <svg viewBox="0 0 540 470" aria-hidden="true" stroke={ink} strokeWidth="5" strokeLinejoin="round">
 <defs><pattern id="dots" width="7" height="7" patternUnits="userSpaceOnUse"><circle r="1.3" fill={ink} stroke="none" cx="2" cy="2"/></pattern></defs>
 <ellipse fill="url(#dots)" cx="270" cy="408" rx="227" ry="33" stroke="none"/>
 <g transform="rotate(-6 270 240)">
 <path fill="#5b8eea" d="M94 114h317l49 45v228H122l-28-40Z"/>
 <rect fill="#ff744c" x="70" y="112" width="354" height="251" rx="27"/>
 <rect fill={paper} x="95" y="137" width="304" height="155" rx="15"/>
 <path fill={paper} d="M156 111V16h176v95Z"/><text x="244" y="53" textAnchor="middle" fontSize="19" stroke="none" fill={ink} fontFamily="monospace">ORDER 101</text>
 <path d="M178 76h135M178 92h75M138 111h214"/>
 <g className="wheel" style={{transformOrigin:'189px 213px',transform:'rotate('+(on?160:0)+'deg)'}} fill="#ffbf53">{Array.from({length:10},(_,i)=><rect key={i} x="178" y="152" width="22" height="38" transform={'rotate('+36*i+' 189 213)'}/>)}<circle cx="189" cy="213" r="46"/><circle cx="189" cy="213" r="18" fill={paper}/><path d="M189 196v34M172 213h34"/></g>
 <circle cx="321" cy="214" r="46" fill="#93caff"/><path d="M298 214h46M321 191v46" strokeWidth="10" style={{transformOrigin:'321px 214px',transform:on?'rotate(135deg)':'none'}} className="wheel"/>
 <rect x="110" y="316" width="273" height="19" rx="9" fill={ink}/>
 {[0,1].map(i=><g key={i} className="slip" style={{transformOrigin:'240px 320px',transform:on?'rotate('+(i?'-9':'12')+'deg) translateX('+(i?92:-92)+'px)':'none',opacity:i&&!on?0:1}}><rect x="145" y="326" width="198" height="110" fill={i?'#9bcaff':paper}/><text x="244" y="363" textAnchor="middle" fill={ink} stroke="none" fontFamily="monospace" fontSize="19">101 / {on?i?'SILVER':'GOLD':'ALEX'}</text><text x="244" y="412" textAnchor="middle" fill={ink} stroke="none" fontWeight="900" fontSize="45">$100</text></g>)}
 </g></svg>
}
export function Rails({on}){
return <svg viewBox="0 0 620 410" aria-hidden="true" fill="none" strokeWidth="15" strokeLinecap="round">
{Array.from({length:12},(_,i)=><path key={i} stroke="#264454" strokeWidth="1" d={'M0 '+(i*36)+'h620'}/>)}
<path stroke="#355464" d="M30 354H180Q210 354 210 324V85Q210 55 240 55H580M85 50v110q0 44 44 44h451"/>
<path stroke="#66efbd" d="M35 204H580"/>
<path className="rail" style={{strokeDashoffset:on?0:430}} stroke="#ffad6b" strokeDasharray="430" d="M210 204h52q28 0 54 26l78 78q26 26 64 26h122"/>
{[[85,204],[210,204],[400,204],[552,204],[552,334],[210,85]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r={i===1?21:13} stroke="#f3f1dc" strokeWidth="7" fill="#0b222c"/>)}
<g fill="#f3f1dc" fontSize="20" fontFamily="monospace"><text x="25" y="172">#101</text><text x="158" y="258">JOIN</text><text x="425" y="172">GOLD $100</text><text x="443" y="385">{on?'SILVER $100':'SILVER —'}</text><text x="245" y="95">MEMBERSHIPS</text></g></svg>}
export function Cafe({on}){
return <svg viewBox="0 0 520 450" aria-hidden="true" stroke="#273e32" strokeWidth="3">
<defs><pattern width="56" height="56" id="check" patternUnits="userSpaceOnUse"><path stroke="#f9e6c4" strokeWidth="29" opacity=".38" d="M0 14h56M14 0v56"/></pattern></defs>
<path d="M12 438V210a248 198 0 0 1 496 0v228Z" fill="#d56445"/><path d="M12 438V210a248 198 0 0 1 496 0v228Z" fill="url(#check)" stroke="none"/>
<g transform="rotate(12 335 226)"><rect x="234" y="97" width="212" height="296" fill="#273e32"/><rect x="225" y="88" width="212" height="296" fill="#fffbed"/>
<g fill="#273e32" stroke="none" fontFamily="Georgia" textAnchor="middle"><text x="331" y="139" fontSize="31" fontStyle="italic">Café Flora</text><text x="331" y="177" fontSize="15">ORDER 101</text><text x="331" y="220" fontSize="21">Gold · $100</text><text x="331" y="256" fontSize="21">{on?'Silver · $100':''}</text><text x="331" y="332" fontSize="40">{on?'$200':'$100'}</text></g><path d="M245 283h170" strokeDasharray="4 5"/></g>
<g transform="translate(136 215)"><circle r="108" fill="#ffdf84"/><circle r="92" fill="none"/><rect x="-104" y="-14" width="47" height="38" rx="15" fill="#fffbed"/><circle r="75" fill="#fffbed"/><circle r="61" fill="#743824"/><path fill="#fae0b3" stroke="none" d="M0 37C-94-24-14-57 0-17C24-61 87-13 0 37"/></g>
<g className="stamp" style={{opacity:on?1:0,transform:on?'none':'translateY(-40px)'}}><circle cx="404" cy="97" r="65" fill="#ffdf84"/><text x="404" y="111" fill="#273e32" stroke="none" textAnchor="middle" fontFamily="Georgia" fontSize="45" fontStyle="italic">× 2</text></g></svg>}
