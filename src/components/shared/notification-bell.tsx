"use client";
import {usePaginatedQuery,useMutation,useQuery,useConvexAuth} from "convex/react";
import {api} from "../../../convex/_generated/api";
import {Bell} from "lucide-react";
import Link from "next/link";
import {useEffect,useRef,useState} from "react";

export function NotificationBell({admin=false}:{admin?:boolean}){
  const [open,setOpen]=useState(false);
  const {isAuthenticated}=useConvexAuth();
  const count=useQuery(api.notifications.unreadCount,isAuthenticated?{}:"skip");
  const {results}=usePaginatedQuery(api.notifications.list,isAuthenticated?{}:"skip",{initialNumItems:8});
  const mark=useMutation(api.notifications.markRead),markAll=useMutation(api.notifications.markAllRead);
  const wrapRef=useRef<HTMLDivElement>(null);

  useEffect(()=>{
    if(!open)return;
    function onPointerDown(event:PointerEvent){
      if(wrapRef.current&&!wrapRef.current.contains(event.target as Node))setOpen(false);
    }
    function onKeyDown(event:KeyboardEvent){if(event.key==="Escape")setOpen(false);}
    document.addEventListener("pointerdown",onPointerDown);
    document.addEventListener("keydown",onKeyDown);
    return ()=>{document.removeEventListener("pointerdown",onPointerDown);document.removeEventListener("keydown",onKeyDown);};
  },[open]);

  return <div className="relative" ref={wrapRef}>
    <button aria-label={`Notifications${count?`, ${count} unread`:""}`} aria-expanded={open} onClick={()=>setOpen(!open)} className="relative grid size-11 place-items-center rounded-xl transition hover:bg-white/70">
      <Bell size={20}/>{!!count&&<span className="absolute right-1 top-1 grid min-h-5 min-w-5 place-items-center rounded-full bg-[#D9829A] px-1 text-[10px] font-bold text-[#303039]">{count>99?"99+":count}</span>}
    </button>
    {open&&<div className="fixed inset-x-3 top-[70px] z-40 w-auto rounded-2xl border border-[#E8E4E1] bg-[#FFFFFF] p-3 shadow-[0_20px_65px_-48px_rgba(54,35,45,.3)] sm:absolute sm:inset-x-auto sm:right-0 sm:top-[calc(100%+8px)] sm:w-[360px]">
      <div className="flex items-center justify-between px-2">
        <strong className="text-[#A94F69]">Notifications</strong>
        <button onClick={()=>void markAll({})} className="inline-flex min-h-11 items-center text-xs font-semibold text-[#A94F69]">Mark all read</button>
      </div>
      <div className="mt-1 max-h-[min(60vh,480px)] overflow-y-auto">
        {results?.map(item=><Link key={item._id} href={item.orderId?(admin?`/admin/orders?order=${item.orderId}`:`/app/orders/${item.orderId}`):"#"} onClick={()=>{void mark({notificationId:item._id});setOpen(false);}} className={`block rounded-xl p-3 text-sm transition hover:bg-[#F3EEEA] ${item.readAt?"":"bg-[#F7ECEF]"}`}><strong className="text-[#A94F69]">{item.title}</strong><p className="mt-1 text-sm leading-5 text-[#77727A]">{item.body}</p></Link>)}
        {results?.length===0&&<p className="p-4 text-center text-sm text-[#77727A]">You’re all caught up.</p>}
      </div>
    </div>}
  </div>;
}
