// Illustrative calculators with validation, using the existing calculator renderer.
const field=(label,value,min,max,step=1)=>({label,value,min,max,step});
const fmt=n=>n.toLocaleString('en-IN',{maximumFractionDigits:2});
const bar=(label,value)=>({label,value});
const practicalCalculators={
volatility:{title:'Compounding path simulator',formula:'End = start × (1 + first return / 100) × (1 + second return / 100). Geometric per-period return = square root of the combined growth factor minus one.',fields:[field('Starting amount',100,1,1e9),field('First return (%)',20,-100,1000,.1),field('Second return (%)',-20,-100,1000,.1)],compute:([p,a,b])=>{const mid=p*(1+a/100),end=mid*(1+b/100);return {metrics:[['Ending amount',fmt(end)],['Arithmetic mean',fmt((a+b)/2)+'%'],['Geometric return',fmt(100*(Math.sqrt(end/p)-1))+'%']],bar:[bar('Start',p),bar('After first period',mid),bar('After second period',end)],unit:'currency units'}}},
runway:{title:'Cash runway stress test',formula:'Net monthly burn = outflows − inflows. Runway = cash ÷ positive burn. Constant burn is a simplifying assumption.',fields:[field('Available cash (₹)',120000,0,1e9),field('Monthly cash inflows (₹)',40000,0,1e9),field('Monthly cash outflows (₹)',60000,0,1e9)],compute:([c,i,o])=>({metrics:[['Monthly net burn',fmt(o-i)+' ₹'],['Estimated runway',o>i?fmt(c/(o-i))+' months':'No finite depletion at this modeled burn']],bar:[bar('Cash at start',c),bar('After one month (floored at zero)',Math.max(0,c+i-o))],unit:'₹'})}
};
function mountPracticalCalculator(id,host){
 const config=practicalCalculators[id];if(!config||!host)return;
 const escape=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 host.innerHTML='<h3>'+escape(config.title)+'</h3><p class="note">Hypothetical inputs. '+escape(config.formula)+'</p><div class="calc-fields">'+config.fields.map((f,i)=>'<label for="calc-'+i+'">'+escape(f.label)+'<input id="calc-'+i+'" type="number" min="'+f.min+'" max="'+f.max+'" step="'+f.step+'" value="'+f.value+'" required inputmode="decimal"></label>').join('')+'</div><div id="calc-output" class="calc-output" aria-live="polite"></div><button type="button" class="action" id="calc-reset">Reset example</button>';
 const fields=[...host.querySelectorAll('input')],out=host.querySelector('#calc-output');
 function render(){if(fields.some(e=>e.value===''||!e.validity.valid||!Number.isFinite(e.valueAsNumber))){out.textContent='Enter a valid value within each field’s allowed range.';return}
 const data=config.compute(fields.map(e=>e.valueAsNumber));const scale=Math.max(1,...data.bar.map(b=>Math.abs(b.value)));
 out.innerHTML='<dl class="calc-metrics">'+data.metrics.map(([k,v])=>'<div><dt>'+escape(k)+'</dt><dd>'+escape(v)+'</dd></div>').join('')+'</dl>'+(data.bar.length?'<p class="note">Comparison ('+escape(data.unit)+'); negative results are marked.</p><div class="calc-bars">'+data.bar.map(b=>'<div class="calc-bar"><span>'+escape(b.label)+'</span><div class="calc-track"><i class="'+(b.value<0?'negative':'')+'" style="width:'+Math.max(0,100*Math.abs(b.value)/scale)+'%"></i></div><strong>'+escape(b.value.toLocaleString('en-IN',{maximumFractionDigits:2}))+'</strong></div>').join('')+'</div>':'');
 }
 host.addEventListener('input',render);host.querySelector('#calc-reset').onclick=()=>{fields.forEach((e,i)=>e.value=config.fields[i].value);render()};render();
}
if(typeof module!=='undefined')module.exports=practicalCalculators;

