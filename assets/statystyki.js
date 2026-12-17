(()=>{
'use strict';
if(location.hostname!=='mikulskigliwice.github.io'||!location.pathname.startsWith('/holmech/'))return;
const id='G-PJK4WEGN6G', key='holmech.stats.v1';
let enabled=false,choice;
try{choice=localStorage.getItem(key)}catch{}
const box=document.querySelector('#hm-consent'),settings=document.querySelector('#hm-settings');
function start(){
 if(enabled)return;
 enabled=true;
 window.dataLayer=window.dataLayer||[];
 function tag(){window.dataLayer.push(arguments)}
 tag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
 tag('js',new Date());
 tag('config',id,{cookie_prefix:'holmech',cookie_path:'/holmech/',cookie_domain:'none',allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+location.pathname,page_referrer:document.referrer.split(/[?#]/)[0]});
 const script=document.createElement('script');script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.append(script);
 document.addEventListener('click',e=>{const a=e.target.closest('a[href^="tel:"]');if(enabled&&a)tag('event','phone_click',{send_to:id,placement:a.closest('header')?'header':a.closest('.hero')?'hero':a.closest('.sticky')?'mobile':'contact',transport_type:'beacon'})},true);
}
function choose(value){
 try{localStorage.setItem(key,value)}catch{}
 box.hidden=true;
 if(value==='yes')start();
 else if(enabled){
 enabled=false;window['ga-disable-'+id]=true;
 for(const part of document.cookie.split(';')){
 const name=part.trim().split('=')[0];if(name.startsWith('holmech'))for(const path of ['/holmech/','/holmech','/'])document.cookie=name+'=; Max-Age=0; Path='+path+'; Secure';
 }
 location.reload();
 }
}
settings.onclick=()=>{box.hidden=false;box.querySelector('button').focus()};
box.querySelector('[data-accept]').onclick=()=>choose('yes');
box.querySelector('[data-reject]').onclick=()=>choose('no');
if(choice==='yes')start();else if(choice!=='no')box.hidden=false;
})();
