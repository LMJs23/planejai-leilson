import type { FormData } from '../types'

function money(value:number){return value.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}

function localAnalysis(data:FormData){
  const expenses=data.fixedExpenses+data.variableExpenses
  const balance=data.income-expenses
  const monthlyGoal=data.goalValue/data.months
  const rate=data.income>0?(expenses/data.income)*100:0
  const status=balance>=monthlyGoal?'Sua meta cabe no orçamento atual.':'Sua meta exige ajuste de prazo, despesas ou renda.'
  return `Olá, ${data.name}! Sua renda mensal é ${money(data.income)} e suas despesas estimadas são ${money(expenses)}, deixando um saldo de ${money(balance)}. Hoje, suas despesas representam ${rate.toFixed(1)}% da renda. Para alcançar “${data.goal}” em ${data.months} meses, a reserva sugerida é ${money(monthlyGoal)} por mês. ${status}\n\nPlano de ação:\n1. Separe o valor da meta logo após receber sua renda.\n2. Revise primeiro os gastos variáveis e defina um limite semanal.\n3. Monte uma reserva para imprevistos antes de assumir novas parcelas.\n4. Acompanhe o progresso uma vez por mês e ajuste o plano quando necessário.`
}

export async function generateAnalysis(data:FormData):Promise<{text:string;source:'Gemini'|'Diagnóstico local'}>{
  const apiKey=import.meta.env.VITE_GEMINI_API_KEY
  const model=import.meta.env.VITE_GEMINI_MODEL||'gemini-2.5-flash'
  if(!apiKey||apiKey==='cole_sua_chave_aqui') return {text:localAnalysis(data),source:'Diagnóstico local'}
  const prompt=`Você é um educador financeiro brasileiro. Gere um diagnóstico educativo, simples e respeitoso, sem prometer rendimentos e sem recomendar produtos específicos. Use no máximo 350 palavras. Dados: nome ${data.name}; renda R$ ${data.income}; gastos fixos R$ ${data.fixedExpenses}; gastos variáveis R$ ${data.variableExpenses}; objetivo ${data.goal}; valor R$ ${data.goalValue}; prazo ${data.months} meses. Inclua resumo, pontos de atenção e plano de ação numerado.`
  try{
    const response=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({contents:[{parts:[{text:prompt}]}]})})
    if(!response.ok) throw new Error('Falha na API')
    const json=await response.json()
    const text=json?.candidates?.[0]?.content?.parts?.[0]?.text
    if(!text) throw new Error('Resposta vazia')
    return {text,source:'Gemini'}
  }catch{return {text:localAnalysis(data),source:'Diagnóstico local'}}
}
