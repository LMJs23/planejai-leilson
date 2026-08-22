import { BarChart3, History, Moon, PiggyBank, Sun, Trash2, WalletCards } from 'lucide-react'
import { FormEvent, useEffect, useMemo, useState } from 'react'
import { generateAnalysis } from './services/analysis'
import type { FormData, Simulation } from './types'

const empty:FormData={name:'',income:0,fixedExpenses:0,variableExpenses:0,goal:'',goalValue:0,months:12}
const STORAGE='planejai-history-v1'
const fields=[
  {key:'name',label:'Como podemos chamar você?',type:'text',placeholder:'Digite seu nome'},
  {key:'income',label:'Qual é sua renda mensal?',type:'number',placeholder:'Ex.: 3500'},
  {key:'fixedExpenses',label:'Quanto você gasta com despesas fixas?',type:'number',placeholder:'Ex.: 1800'},
  {key:'variableExpenses',label:'Quanto gasta com despesas variáveis?',type:'number',placeholder:'Ex.: 700'},
  {key:'goal',label:'Qual é seu objetivo financeiro?',type:'text',placeholder:'Ex.: montar uma reserva'},
  {key:'goalValue',label:'Quanto custa seu objetivo?',type:'number',placeholder:'Ex.: 10000'},
  {key:'months',label:'Em quantos meses quer alcançar?',type:'number',placeholder:'Ex.: 12'},
] as const

export default function App(){
  const [dark,setDark]=useState(()=>localStorage.getItem('planejai-theme')==='dark')
  const [page,setPage]=useState<'form'|'result'|'history'>('form')
  const [step,setStep]=useState(0)
  const [form,setForm]=useState<FormData>(empty)
  const [result,setResult]=useState<Simulation|null>(null)
  const [loading,setLoading]=useState(false)
  const [error,setError]=useState('')
  const [history,setHistory]=useState<Simulation[]>(()=>{try{return JSON.parse(localStorage.getItem(STORAGE)||'[]')}catch{return []}})
  useEffect(()=>{document.documentElement.classList.toggle('dark',dark);localStorage.setItem('planejai-theme',dark?'dark':'light')},[dark])
  useEffect(()=>localStorage.setItem(STORAGE,JSON.stringify(history)),[history])
  const field=fields[step]
  const current=String(form[field.key]??'')
  const valid=field.type==='text'?current.trim().length>1:Number(current)>0
  const progress=((step+1)/fields.length)*100
  const balance=useMemo(()=>form.income-form.fixedExpenses-form.variableExpenses,[form])
  function setValue(value:string){setForm(p=>({...p,[field.key]:field.type==='number'?Number(value):value}))}
  function next(e:FormEvent){e.preventDefault();setError('');if(!valid){setError('Preencha este campo para continuar.');return}if(step<fields.length-1)setStep(step+1);else finish()}
  async function finish(){setLoading(true);setError('');const generated=await generateAnalysis(form);const item:Simulation={...form,id:crypto.randomUUID(),createdAt:new Date().toISOString(),analysis:generated.text,source:generated.source};setHistory(p=>[item,...p]);setResult(item);setLoading(false);setPage('result')}
  function reset(){setForm(empty);setStep(0);setResult(null);setPage('form')}
  function open(item:Simulation){setResult(item);setPage('result')}
  return <div className="min-h-screen bg-slate-50 text-slate-900 transition dark:bg-[#0f0d16] dark:text-slate-50">
    <header className="border-b border-slate-200 bg-white/80 backdrop-blur dark:border-white/10 dark:bg-[#181622]/90"><nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
      <button onClick={reset} className="flex items-center gap-2 font-bold"><span className="grid h-10 w-10 place-items-center rounded-2xl bg-violet-600 text-white"><WalletCards size={21}/></span><span className="text-xl">Planej<span className="text-violet-600">.ai</span></span></button>
      <div className="flex gap-2"><button aria-label="Histórico" onClick={()=>setPage('history')} className="rounded-xl p-3 hover:bg-slate-100 dark:hover:bg-white/10"><History size={20}/></button><button aria-label="Alternar tema" onClick={()=>setDark(!dark)} className="rounded-xl p-3 hover:bg-slate-100 dark:hover:bg-white/10">{dark?<Sun size={20}/>:<Moon size={20}/>}</button></div>
    </nav></header>
    {page==='form'&&<main className="mx-auto max-w-xl px-4 py-12"><div className="mb-8 text-center"><div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-3xl bg-violet-100 text-violet-600 dark:bg-violet-500/15"><PiggyBank size={36}/></div><h1 className="text-3xl font-extrabold">Vamos planejar seu futuro</h1><p className="mt-2 text-slate-500 dark:text-slate-400">Responda algumas perguntas e receba um diagnóstico personalizado.</p></div>
      <section className="rounded-3xl bg-white p-6 shadow-xl shadow-slate-200/60 dark:bg-[#181622] dark:shadow-none"><div className="mb-6"><div className="mb-2 flex justify-between text-sm text-slate-500"><span>Passo {step+1} de {fields.length}</span><span>{Math.round(progress)}%</span></div><div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10"><div className="h-full rounded-full bg-violet-600 transition-all" style={{width:`${progress}%`}}/></div></div>
      <form onSubmit={next}><label className="mb-3 block text-lg font-semibold">{field.label}</label><input autoFocus type={field.type} min={field.type==='number'?1:undefined} value={current==='0'?'':current} onChange={e=>setValue(e.target.value)} placeholder={field.placeholder} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:border-white/10 dark:bg-white/5"/>{error&&<p className="mt-2 text-sm text-red-500">{error}</p>}<div className="mt-6 flex gap-3">{step>0&&<button type="button" onClick={()=>setStep(step-1)} className="flex-1 rounded-2xl bg-slate-100 px-5 py-3 font-semibold dark:bg-white/10">Voltar</button>}<button disabled={loading} className="flex-1 rounded-2xl bg-violet-600 px-5 py-3 font-semibold text-white hover:bg-violet-700 disabled:opacity-60">{loading?'Analisando...':step===fields.length-1?'Gerar diagnóstico':'Continuar'}</button></div></form></section>
      {form.income>0&&<p className="mt-5 text-center text-sm text-slate-500">Saldo estimado até aqui: <strong className={balance>=0?'text-emerald-600':'text-red-500'}>{balance.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}</strong></p>}</main>}
    {page==='result'&&result&&<main className="mx-auto max-w-3xl px-4 py-12"><button onClick={reset} className="mb-6 text-sm font-semibold text-violet-600">← Nova simulação</button><section className="rounded-3xl bg-white p-7 shadow-xl shadow-slate-200/60 dark:bg-[#181622] dark:shadow-none"><div className="mb-5 flex items-center gap-3"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-100 text-violet-600 dark:bg-violet-500/15"><BarChart3/></span><div><h1 className="text-2xl font-bold">Seu diagnóstico financeiro</h1><p className="text-sm text-slate-500">Gerado por: {result.source}</p></div></div><div className="whitespace-pre-line leading-7 text-slate-700 dark:text-slate-300">{result.analysis}</div><p className="mt-6 rounded-2xl bg-amber-50 p-4 text-sm text-amber-800 dark:bg-amber-500/10 dark:text-amber-200">Conteúdo educativo. Para decisões importantes, procure orientação profissional.</p></section></main>}
    {page==='history'&&<main className="mx-auto max-w-4xl px-4 py-12"><div className="mb-7 flex items-end justify-between"><div><h1 className="text-3xl font-extrabold">Histórico</h1><p className="mt-1 text-slate-500">Suas simulações ficam salvas neste navegador.</p></div><button onClick={reset} className="rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold text-white">Nova simulação</button></div>{history.length===0?<div className="rounded-3xl border border-dashed border-slate-300 p-12 text-center text-slate-500 dark:border-white/15">Nenhuma simulação salva ainda.</div>:<div className="grid gap-4 sm:grid-cols-2">{history.map(item=><article key={item.id} className="rounded-3xl bg-white p-5 shadow-md dark:bg-[#181622]"><p className="text-xs text-slate-500">{new Date(item.createdAt).toLocaleString('pt-BR')}</p><h2 className="mt-2 text-lg font-bold">{item.goal}</h2><p className="mt-1 text-sm text-slate-500">Meta: {item.goalValue.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})} em {item.months} meses</p><div className="mt-5 flex gap-2"><button onClick={()=>open(item)} className="flex-1 rounded-xl bg-violet-600 px-3 py-2 text-sm font-semibold text-white">Ver detalhes</button><button aria-label="Excluir" onClick={()=>setHistory(p=>p.filter(x=>x.id!==item.id))} className="rounded-xl bg-red-50 px-3 text-red-500 dark:bg-red-500/10"><Trash2 size={18}/></button></div></article>)}</div>}</main>}
  </div>
}
