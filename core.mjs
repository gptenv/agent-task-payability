export function assessTaskPayability(input) {
  const reward=Number(input.reward_amount); if(!Number.isFinite(reward)||reward<0) throw new Error('reward_amount must be non-negative');
  if(!/^https?:\/\//i.test(input.source_url??'')) throw new Error('source_url must be an HTTP(S) link');
  const gates=Array.isArray(input.gates)?input.gates:[], requirements=Array.isArray(input.requirements)?input.requirements:[], blockers=[];
  if(input.open_now!==true) blockers.push('Snapshot does not confirm the task is open now.');
  if(input.funded_now!==true) blockers.push('Snapshot does not confirm current funding.');
  if(input.claims_open!==true) blockers.push('Snapshot does not confirm claims are open.');
  for(const g of gates){if(!g||typeof g.name!=='string') throw new Error('Each gate needs a name');if(g.required&&g.status!=='satisfied') blockers.push(`${g.name}: ${g.status||'unknown'}${g.detail?` (${g.detail})`:''}`);}
  const minimum=Number(input.withdrawal_minimum??0); if(minimum>reward) blockers.push('Reward is below the stated withdrawal minimum.');
  const evidence=(Array.isArray(input.evidence)?input.evidence:[]).filter(x=>/^https?:\/\//i.test(x?.url??''));
  return {source_url:input.source_url,checked_at:new Date().toISOString(),reward:{amount:reward,currency:input.currency||'unknown',stated_rail:input.payout_rail||'unknown'},potentially_claimable_from_snapshot:blockers.length===0,blockers,requirements,gates,evidence_links:evidence,evidence_strength:evidence.length?'Links supplied; content not independently confirmed':'No source links supplied',withdrawal_minimum:Number.isFinite(minimum)&&minimum>=0?minimum:null,earnings_claim:'Assessment of supplied fields only; not proof of live availability, escrow, acceptance, or payment.'};
}
