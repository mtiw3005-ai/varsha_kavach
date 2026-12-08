import { LayoutGrid, Map, CloudRain, Route, ClipboardCheck, Truck, Shield, Waves, Mic, X, ChevronRight, Wallet } from 'lucide-react';
import { modules } from './jabalpurData';
const icons = [LayoutGrid,Map,CloudRain,Route,ClipboardCheck,Truck];
export function Brand() {
  return <div className="brand"><div className="brand-mark"><Shield size={25}/><Waves size={13}/></div><div><strong>Varsha<span>Kavach</span></strong><small>JABALPUR MONSOON OS</small></div></div>;
}
export default function SidebarNav({view, go, hi, karma, showReport, open, close}) {
  return <><button className={'sidebar-scrim '+(open?'visible':'')} onClick={close} aria-label="Close navigation"/><aside className={'sidebar '+(open?'open':'')}>
    <div className="sidebar-head"><Brand/><button className="icon-btn sidebar-close" onClick={close} aria-label="Close navigation"><X size={19}/></button></div>
    <div className="nav-caption">{hi?'कार्यस्थल':'WORKSPACE'}</div>
    <nav aria-label="Workspace">{modules.map(([id,en,hindi],i)=>{const Icon=icons[i];return <button key={id} onClick={()=>go(id)} className={'nav-item '+(id===view?'active':'')} aria-current={id===view?'page':undefined}><Icon size={17}/><span>{hi?hindi:en}</span>{id===view&&<ChevronRight size={14} className="nav-arrow"/>}</button>})}</nav>
    <div className="sidebar-bottom"><div className="wallet"><div className="wallet-title"><Wallet size={14}/>{hi?'नागरिक कर्म वॉलेट':'CIVIC KARMA WALLET'}</div><strong>{karma} <small>/ 850 pts</small></strong><div className="wallet-track"><span style={{width:Math.min(100,karma/8.5)+'%'}}/></div><p>{hi?'सिटी बस पास लक्ष्य':'City bus pass goal · demo'}</p></div>
    <button className="btn btn-outline voice" onClick={()=>showReport(true)}><Mic size={15}/> {hi?'बोलकर रिपोर्ट करें':'Bolkar Report Karein'}</button>
    <footer><span className="online-dot"/> {hi?'सिमुलेशन चालू है':'Simulation online'}</footer></div>
  </aside></>;
}
