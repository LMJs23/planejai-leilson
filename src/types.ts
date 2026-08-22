export type FormData={name:string;income:number;fixedExpenses:number;variableExpenses:number;goal:string;goalValue:number;months:number}
export type Simulation=FormData&{id:string;createdAt:string;analysis:string;source:'Gemini'|'Diagnóstico local'}
