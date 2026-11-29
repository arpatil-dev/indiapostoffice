/* India Post – Home page */
PAGE.id='home';PAGE.title='Home';
const svcCard=(i,t,d,h)=>`<div class="card sc"><img class="cimg" src="${IMG[i]}" alt="${ALT[i]}" width="720" height="540"><h3>${t}</h3><p>${d}</p>${btn(h,t==='Send Parcel'?'Start sending':t==='Track Parcel'?'Track now':'Calculate','sec')}</div>`;
const hero=`<img class="himg" src="${IMG.hero}" alt="A smiling postal worker in khaki uniform with a red bag hands a parcel to a woman at a garden gate" width="1100" height="619">`;
PAGE.body=()=>`<div class="wrap hero"><div><h1 tabindex="-1">Send. Track. Stay Informed.</h1><p class="lead">Simple and accessible postal services for everyone.</p><div class="row">${btn('send-parcel','Send a Parcel')}${btn('track-parcel','Track Your Parcel','sec')}</div></div>${hero}</div>
<div class="wrap"><section aria-labelledby="sv"><h2 id="sv">Our services</h2><div class="grid">${svcCard('pack','Send Parcel','Choose domestic or international and enter your parcel details.','send-parcel')}${svcCard('scale','Calculate Postage','See illustrative postage options for your parcel.','calculate-postage')}${svcCard('scan','Track Parcel','Enter a consignment number to see its journey.','track-parcel')}</div></section>
<section aria-labelledby="hw"><h2 id="hw">How it works</h2><div class="grid">${[['Choose','Pick domestic or international.'],['Enter details','Fill in sender, receiver and parcel information.'],['Review postage','Compare options, then confirm.']].map((s,i)=>`<div class="card step"><b aria-hidden="true">${i+1}</b><div><h3>Step ${i+1}: ${s[0]}</h3><p>${s[1]}</p></div></div>`).join('')}</div></section>
<section aria-labelledby="ai"><div class="info"><div><h2 id="ai">Made to be used by everyone</h2><p>Make text larger, switch to high contrast, or have any page read aloud. Every action works with a keyboard.</p></div><div>${btn('help-accessibility','Open accessibility settings','sec')}</div></div></section></div>`;

start();
