/* India Post – Send Parcel page */
PAGE.id='send-parcel';PAGE.title='Send Parcel';

PAGE.body=()=>`<div class="wrap"><h1 tabindex="-1">What would you like to send?</h1><img class="banner" src="${IMG.banner}" alt="${ALT.banner}" width="1200" height="675">${stepper(0)}${S.err.type?`<div class="alert" role="alert" id="type-err">${S.err.type}</div>`:''}
<fieldset style="border:0;padding:0;background:none"><legend class="sr">Parcel type</legend><div class="choice">${[['domestic','home','Domestic Parcel','Send within India, from any PIN code to any other.'],['international','globe','International Parcel','Send to another country with customs details.']].map(o=>`<label class="opt"><input type="radio" name="type" value="${o[0]}" ${S.type===o[0]?'checked':''}><span class="ico">${ic(o[1],28)}</span><h2 style="font-size:1.4rem">${o[2]}</h2><p>${o[3]}</p><span class="tag">${ic('check',18)} Selected</span></label>`).join('')}</div></fieldset>
<div class="row">${btn('home','Back','sec')}<button class="btn pri" data-a="type-next">Continue</button></div></div>`;
PAGE.actions['type-next']=()=>{const v=document.querySelector('input[name=type]:checked');if(!v){S.err={type:'Please choose Domestic Parcel or International Parcel to continue.'};render('err');return}S.type=v.value;S.err={};save();location.href='parcel-details.html'};
start();
