// Actualiza únicamente la captura de septiembre de 2026. Conserva otras fuentes.
import {readFile,writeFile} from 'node:fs/promises';
const data=new URL('../public/data/',import.meta.url);
const file=new URL('comisiones.json',data);
const source='fichas-alp-septiembre-2026';
const rows=[];
try{
 const previous=JSON.parse(await readFile(file,'utf8'));
 rows.push(...previous.filter(row=>row.origen!==source));
}catch(error){if(error.code!=='ENOENT')throw error;}
const {gestion,personas}=JSON.parse(await readFile(new URL('gestiones/bo-eleccion-2025.json',data),'utf8'));
for(const person of personas){
 if(!person.portal_archivo)continue;
 const portal=JSON.parse(await readFile(new URL('../'+person.portal_archivo,data),'utf8'));
 if(!portal.snapshot_utc.startsWith('2026-09-16'))continue;
 for(const mandate of portal.mandatos){
  if(!mandate.activo_snapshot||!mandate.comision||mandate.periodo!==person.legislatura)continue;
  if(mandate.camara!==person.camara.toUpperCase()||!portal.perfil_url.startsWith('https://'))throw new Error(person.id);
  rows.push({
   anio:2026,periodo:gestion.id,camara:person.camara,gestion:'2025–2026',
   comision:mandate.comision,nombre:portal.nombre_completo,cargo:mandate.cargo,
   comite:mandate.comite,condicion:person.condicion,url:portal.perfil_url,
   captura_utc:portal.snapshot_utc,origen:source,
  });
 }
}
const added=rows.filter(row=>row.origen===source);
if(!added.length)throw new Error('No se encontró la captura de septiembre de 2026.');
await writeFile(file,JSON.stringify(rows,null,2)+'\n');
console.log(added.length,'integrantes en',new Set(added.map(row=>row.comision)).size,'comisiones.');
