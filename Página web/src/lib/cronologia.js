const days=new Intl.DateTimeFormat('es-BO',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
const months=new Intl.DateTimeFormat('es-BO',{month:'short',year:'numeric',timeZone:'UTC'});

// Inicio del ejercicio parlamentario. En los años de transición este corte se
// usa para la cronología, mientras la nómina anual tiene su propio corte.
const starts=Object.entries({
 'bo-eleccion-1980':'1982-10-01', 'bo-eleccion-1985':'1985-08-06',
 'bo-eleccion-1989':'1989-08-06', 'bo-eleccion-1993':'1993-08-06',
 'bo-eleccion-1997':'1997-08-06', 'bo-eleccion-2002':'2002-08-06',
 'bo-eleccion-2005':'2006-01-20', 'bo-eleccion-2009':'2010-01-20',
 'bo-eleccion-2014':'2015-01-18', 'bo-eleccion-2020':'2020-11-04',
 'bo-eleccion-2025':'2025-11-04',
});

export function periodForRecord(record){
 if(record.clase==='proyecto'){
  const session=record.periodo.slice(0,4);
  return starts.findLast(([,start])=>start.slice(0,4)<=session)?.[0];
 }
 const {fecha}=record;
 const earliest=fecha.length===4?fecha+'-01-01':fecha.length===7?fecha+'-01':fecha;
 // 31 es un límite al comparar meses ISO, no una fecha atribuida al registro.
 const latest=fecha.length===4?fecha+'-12-31':fecha.length===7?fecha+'-31':fecha;
 const first=starts.findLast(([,start])=>start<=earliest)?.[0];
 const last=starts.findLast(([,start])=>start<=latest)?.[0];
 return first===last?first:undefined;
}

export function yearsForPeriod(manifest,id){
 const index=starts.findIndex(([key])=>key===id);
 if(index<0)return [];
 const first=Number(starts[index][1].slice(0,4));
 const last=Number(starts[index+1]?.[1].slice(0,4)??Infinity);
 return manifest.anios.map(a=>a.anio).filter(year=>first<=year&&year<=last);
}

export const eventTypes={
 economico:{singular:'Económico',plural:'Económicos'},
 politico:{singular:'Político',plural:'Políticos'},
 social:{singular:'Social',plural:'Sociales'},
 internacional:{singular:'Internacional',plural:'Internacionales'},
 censura:{singular:'Censura a ministros',plural:'Censura a ministros'},
};

export function validDate(value){
 if(!/^\d{4}(-\d{2}(-\d{2})?)?$/.test(value))return false;
 const complete=value.length===4?value+'-01-01':value.length===7?value+'-01':value;
 const date=new Date(complete+'T00:00:00Z');
 return Number.isFinite(date.getTime())&&date.toISOString().slice(0,10)===complete;
}
export function dateLabel(value){
 if(value.length===10)return days.format(new Date(value+'T00:00:00Z'));
 if(value.length===7)return months.format(new Date(value+'-01T00:00:00Z'));
 return value;
}
export function eventDateLabel(record){
 if(record.clase==='proyecto'&&record.fecha.length===4)return 'Gestión '+record.periodo;
 if(record.naturaleza==='balance_anual')return 'Balance de '+record.fecha;
 return dateLabel(record.fecha)+(record.fecha_fin?' – '+dateLabel(record.fecha_fin):'');
}
export function timelineLabel(record){
 if(record.clase==='proyecto')return 'Proyecto '+record.numero;
 return record.tipo?eventTypes[record.tipo].singular:'Ley '+record.numero;
}
export function eventYears(record){
 const start=Number(record.fecha.slice(0,4)),end=Number((record.fecha_fin||record.fecha).slice(0,4));
 return Array.from({length:end-start+1},(_,i)=>start+i);
}
export function compareEvents(a,b){
 return Number(a.naturaleza==='balance_anual')-Number(b.naturaleza==='balance_anual')||a.fecha.localeCompare(b.fecha)||a.titulo.localeCompare(b.titulo,'es');
}
