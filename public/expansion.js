/* Curated expansion. Original 60 lesson IDs remain stable for imported learning history. */
const EXPANSION_GROUPS=[];
function addExpansion(name,short,description,color,artId,type,rows){
 const group=GROUPS.length,start=LAWS.length;
 GROUPS.push({name,short,description,color,icon:'◇',art:artId});
 const entries=rows.trim().split('\n').filter(Boolean).map((row,i)=>{
 const [name,definition,mechanism,example,everyday,apply,caveat,steps,trap,exercise,kind]=row.split('|');
 if(!name||!definition||!mechanism||!example||!everyday||!apply||!caveat||!steps||!trap)throw Error('Incomplete expansion record '+row);
 return {id:start+i,group,name,type:kind||type,definition,mechanism,example,everyday,apply,caveat,steps:steps.split('~'),question:example+' Which response best applies '+name+'?',correct:apply,wrong:[trap,'Use the principle as a rigid rule without evaluating the actual circumstances.'],exercise:exercise||'Recall a situation like this: '+everyday+' Write down what you expected. '+apply+' Record the result and compare it with your original expectation.',related:[]};
 });
 entries.forEach(l=>LAWS.push(l));
 STARTS.push(LAWS.length);EXPANSION_GROUPS.push({group,start,count:entries.length});
}
