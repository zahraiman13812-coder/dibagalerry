import Store from '../store';
export default async function Page({params,searchParams}:{params:Promise<{slug?:string[]}>;searchParams:Promise<Record<string,string|string[]|undefined>>}) {const {slug=[]}=await params;const query=await searchParams;return <Store key={slug.join('/')+JSON.stringify(query)} path={slug}/>}
