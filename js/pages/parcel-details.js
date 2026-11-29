/* India Post – Parcel Details page */
PAGE.id='parcel-details';PAGE.title='Parcel Details';
function field(id,label,o={}){const v=S.f[id]||'',e=S.err[id];const common=`id="${id}" name="${id}" value="${esc(v)}" ${o.req!==false?'required':''} aria-describedby="${id}-h ${id}-e" aria-invalid="${e?'true':'false'}" autocomplete="${o.ac||'off'}"`;
 const inp=o.area?`<textarea id="${id}" name="${id}" rows="3" placeholder="${o.ph||''}" aria-describedby="${id}-h ${id}-e" aria-invalid="${e?'true':'false'}">${esc(v)}</textarea>`:`<input type="${o.type||'text'}" ${o.mode?`inputmode="${o.mode}"`:''} ${o.max?`maxlength="${o.max}"`:''} ${o.min!=null?`min="${o.min}" step="any"`:''} placeholder="${o.ph||''}" ${common}>`;
 return `<div class="${o.full?'full':''}"><label for="${id}">${label}${o.req!==false?' <span class="req" aria-hidden="true">*</span>':' (optional)'}</label>${inp}<div id="${id}-h" class="hint">${o.hint||''}</div><div id="${id}-e" class="err ${e?'on':''}">${e||''}</div></div>`}
const person=(p,t)=>`<fieldset><legend>${t} Details</legend><div class="fg">${field(p+'n','Full Name',{ac:'name',ph:'e.g. Anita Sharma'})}${field(p+'m','Mobile Number',{type:'tel',mode:'numeric',max:10,ph:'10-digit number',hint:'10 digits, starting with 6, 7, 8 or 9'})}${field(p+'p','PIN Code',{mode:'numeric',max:6,ph:'6-digit PIN',hint:'6 digits, not starting with 0'})}${field(p+'c','City',{ph:'e.g. Jammu'})}${field(p+'s','State',{ph:'e.g. Jammu and Kashmir'})}${field(p+'a','Address',{area:1,full:1,ph:'House no., street, locality'})}</div></fieldset>`;
function validate(){const f=S.f,e={};const need=(k,m)=>{if(!(f[k]||'').trim())e[k]=m};
 for(const p of['s','r']){const w=p==='s'?'sender':'receiver';need(p+'n',`Enter the ${w}'s full name.`);need(p+'c',`Enter the ${w}'s city.`);need(p+'s',`Enter the ${w}'s state.`);need(p+'a',`Enter the ${w}'s address.`);
  if(!/^[6-9]\d{9}$/.test((f[p+'m']||'').trim()))e[p+'m']='Enter a valid 10-digit mobile number starting with 6, 7, 8 or 9.';
  if(!/^[1-9]\d{5}$/.test((f[p+'p']||'').trim()))e[p+'p']='Enter a valid 6-digit PIN code.'}
 if(!f.art)e.art='Select an article type.';
 [['w','weight in grams'],['l','length in cm'],['wd','width in cm'],['ht','height in cm']].forEach(([k,n])=>{if(!(parseFloat(f[k])>0))e[k]=`Enter the ${n} as a number greater than 0.`});
 return e}
PAGE.body=()=>{const hasE=Object.keys(S.err).length;return`<div class="wrap"><h1 tabindex="-1">Tell us about your parcel.</h1>${stepper(1)}<p>Parcel type: <strong>${S.type==='international'?'International':'Domestic'}</strong>. Fields marked <span class="req">*</span> are required.</p>
${hasE?`<div class="alert" role="alert" tabindex="-1" id="esum">Please fix ${Object.keys(S.err).length} field(s) marked below.</div>`:''}
<form id="pf" novalidate>${person('s','Sender')}${person('r','Receiver')}<fieldset><legend>Parcel Information</legend><div class="fg">
<div><label for="art">Article Type <span class="req" aria-hidden="true">*</span></label><select id="art" name="art" required aria-describedby="art-e" aria-invalid="${S.err.art?'true':'false'}"><option value="">Select type</option>${['Documents','Clothing','Books','Electronics','Gifts','Food (non-perishable)','Other'].map(o=>`<option ${S.f.art===o?'selected':''}>${o}</option>`).join('')}</select><div id="art-e" class="err ${S.err.art?'on':''}">${S.err.art||''}</div></div>
${field('w','Weight in grams',{type:'number',mode:'numeric',min:0,ph:'e.g. 500'})}${field('l','Length in cm',{type:'number',mode:'decimal',min:0,ph:'e.g. 30'})}${field('wd','Width in cm',{type:'number',mode:'decimal',min:0,ph:'e.g. 20'})}${field('ht','Height in cm',{type:'number',mode:'decimal',min:0,ph:'e.g. 10'})}${field('d','Parcel Description',{area:1,full:1,req:false,ph:'What is inside?'})}</div></fieldset>
<div class="row">${btn('send-parcel','Back','sec')}<button class="btn pri" type="submit">Continue</button></div></form></div>`};
PAGE.input=t=>{if(!t.closest('#pf'))return;S.f[t.name]=t.value;save();if(S.err[t.name]){delete S.err[t.name];t.setAttribute('aria-invalid','false');const e=$('#'+t.name+'-e');if(e){e.textContent='';e.classList.remove('on')}}};
PAGE.change=t=>{if(t.name==='art'&&t.closest('#pf')){S.f.art=t.value;save()}};
PAGE.submit.pf=()=>{S.err=validate();if(Object.keys(S.err).length){render('err');return}S.confirmed=false;save();location.href='calculate-postage.html'};
start();
