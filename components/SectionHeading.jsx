'use client';
import './SectionHeading.css';
import {useApp} from '../lib/ctx';
export default function SectionHeading({label,title,sub}){
 const {t}=useApp();
 return <div className="sh">
  <p className="sh-label">— {t(label)} —</p>
  <h2 className="sh-title serif">{t(title)}</h2>
  {sub&&<p className="sh-sub">{t(sub)}</p>}
 </div>}
