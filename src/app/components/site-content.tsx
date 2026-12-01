'use client';
import {storeApi} from '../lib/server-api';
import {createContext,useContext,useEffect,useState,type ReactNode} from 'react';
export type SiteContent={texts:Record<string,string>;images:Record<string,string>;links:Record<string,string>;phone:string;address:string;showBenefits:boolean;hiddenSections:string[]};
export const defaults:SiteContent={texts:{},images:{},links:{},phone:process.env.NEXT_PUBLIC_STORE_PHONE||'',address:process.env.NEXT_PUBLIC_STORE_ADDRESS||'',showBenefits:true,hiddenSections:[]};
const Context=createContext({content:defaults,save:async(value:SiteContent)=>{void value;},t:(s:string)=>s});
export function SiteContentProvider({children}:{children:ReactNode}){const [content,setContent]=useState(defaults);useEffect(()=>{storeApi<Partial<SiteContent>>('content').then(v=>setContent({...defaults,...v})).catch(()=>{});},[]);const save=async(v:SiteContent)=>{await storeApi('admin/content','POST',v);setContent(v)};return <Context.Provider value={{content,save,t:s=>content.texts[s]??s}}>{children}</Context.Provider>}
export const useSiteContent=()=>useContext(Context);
export function safeLink(s:string){return /^https?:\/\/[^\s]+$/i.test(s)||(/^\/(?!\/)[^\s\\]*$/.test(s));}
