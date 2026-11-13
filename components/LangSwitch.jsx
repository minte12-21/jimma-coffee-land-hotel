'use client';
import './LangSwitch.css';
import {useApp} from '../lib/ctx';
import {langs} from '../lib/i18n';
export default function LangSwitch({light}){
 const {lang,setLang}=useApp();
 return <div className={`ls ${light?'ls-light':'ls-dark'}`}>
  {langs.map(([c,l])=><button key={c} onClick={()=>setLang(c)} className={lang===c?'active':''}>{l}</button>)}
 </div>}
