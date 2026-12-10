function proposal(prefix){const ids={Date:'date',Time:'time',Complex:'complex',Field:'field',OtherComplex:'otherComplex',OtherField:'otherField'};const v=(name)=>$(prefix?'review'+name:ids[name]).value.trim();
 const c=v('Complex'),f=v('Field');return {date:v('Date'),time:v('Time'),
 complex:c==='__OTHER__'?v('OtherComplex'):c,field:f==='__OTHER__'||c==='__OTHER__'?v('OtherField'):f};}
async function setProposal(prefix,p){const dateId=prefix?'reviewDate':'date',timeId=prefix?'reviewTime':'time';
 $(dateId).value=/^\d{4}-\d{2}-\d{2}$/.test(p.date)?p.date:'';$(timeId).value=p.time;
 const cid=prefix?'reviewComplex':'complex';const has=facilityData.some(x=>x.complex===p.complex);
 const missing=/^(?:|TBD|TBA|NOT ASSIGNED|UNASSIGNED)$/i.test(String(p.complex||'').trim());
 if(missing){$(cid).value='';$(prefix?'reviewOtherComplex':'otherComplex').value='';$(prefix?'reviewOtherField':'otherField').value='';await changeComplex(prefix);return;}
 $(cid).value=has?p.complex:'__OTHER__';
 if(!has)$(prefix?'reviewOtherComplex':'otherComplex').value=p.complex;
 await changeComplex(prefix,p.field);
 if(!has||$(prefix?'reviewField':'field').value==='__OTHER__')$(prefix?'reviewOtherField':'otherField').value=p.field;
}
