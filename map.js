/* Adventure map: the whole land on one screen. Each stop runs a real mini-game from the game page.
   Only active when the address ends in #adventure, so the normal game is unchanged. */
(function(){
"use strict";
if(location.hash!=="#adventure"||!window.LB) return;
var OWL={"hello": {"text": "Hello, friend! I am Hoot, the wise old owl.", "t": [0.0, 0.6, 1.191, 1.386, 1.606, 2.011, 2.256, 2.696, 2.941], "d": 3.598}, "choose": {"text": "Who will ride the balloon with you? Tap a friend.", "t": [0.0, 0.186, 0.391, 0.725, 0.911, 1.302, 1.507, 1.999, 2.3, 2.538], "d": 3.068}, "welcome": {"text": "Welcome to Sunny Meadow! The animals need help getting ready for the Big Letter Festival.", "t": [0.0, 0.574, 0.758, 1.148, 1.786, 1.992, 2.566, 2.793, 3.02, 3.452, 3.842, 4.047, 4.253, 4.458, 4.87], "d": 5.818}, "tap": {"text": "Tap the glowing spot to start.", "t": [0.0, 0.249, 0.499, 1.023, 1.299, 1.522], "d": 2.242}, "done1": {"text": "Well done! Your path is open. Tap the next spot.", "t": [0.0, 0.248, 0.901, 1.149, 1.398, 1.599, 2.252, 2.477, 2.702, 2.951], "d": 3.57}, "done2": {"text": "Wonderful! On we go.", "t": [0.0, 0.871, 1.174, 1.477], "d": 1.919}, "back": {"text": "That is all right. Tap the glowing spot when you are ready.", "t": [0.0, 0.27, 0.489, 0.734, 1.356, 1.556, 1.756, 2.178, 2.399, 2.62, 2.82, 3.158], "d": 3.538}, "chest": {"text": "A treasure chest! You found a new flag for your balloon.", "t": [0.0, 0.163, 0.759, 1.411, 1.646, 1.93, 2.117, 2.352, 2.611, 2.847, 3.106], "d": 3.601}, "big": {"text": "This is the Windmill. It is a bigger challenge. You can do it!", "t": [0.0, 0.3, 0.544, 0.816, 1.694, 1.861, 2.029, 2.177, 2.551, 3.441, 3.649, 3.857, 4.044], "d": 4.366}, "gate": {"text": "The Festival Gate! When you know thirteen big letters, the gate will open.", "t": [0.0, 0.2, 0.78, 1.519, 1.749, 1.958, 2.188, 2.648, 2.857, 3.593, 3.801, 4.173, 4.401], "d": 4.907}, "practice": {"text": "Let's practice some more letters together.", "t": [0.0, 0.218, 0.791, 1.145, 1.499, 1.915], "d": 2.611}, "open": {"text": "You know thirteen big letters! The Festival Gate is open.", "t": [0.0, 0.229, 0.483, 0.989, 1.219, 1.954, 2.184, 2.849, 3.26, 3.466], "d": 4.267}, "fork": {"text": "The path splits here. Which way shall we go? Tap one.", "t": [0.0, 0.22, 0.464, 0.752, 1.421, 1.736, 1.997, 2.312, 2.546, 3.002, 3.309], "d": 3.829}, "book": {"text": "A new page is filled in your Alphabet Book.", "t": [0.0, 0.181, 0.409, 0.817, 1.022, 1.477, 1.682, 1.933, 2.593], "d": 3.234}, "i_three": {"text": "Three right! Answer three questions to open the path.", "t": [0.0, 0.372, 1.064, 1.523, 1.8, 2.33, 2.536, 2.947, 3.176], "d": 3.644}, "i_drift": {"text": "Balloon collector! Find all the balloons with the right letter.", "t": [0.0, 0.457, 1.348, 1.587, 1.804, 2.021, 2.501, 2.74, 2.957, 3.219], "d": 4.025}, "i_rise": {"text": "Up and away! Catch the right balloons as they float by.", "t": [0.0, 0.22, 0.466, 1.178, 1.475, 1.721, 2.017, 2.56, 2.78, 3.051, 3.348], "d": 3.968}, "i_feed": {"text": "A hungry friend needs your help! Feed them the right balloons.", "t": [0.0, 0.201, 0.709, 1.041, 1.347, 1.627, 2.417, 2.708, 2.998, 3.261, 3.579], "d": 4.16}, "finale": {"text": "You finished Sunny Meadow! The meadow flowers are ready for the festival, and your friends are having a parade.", "t": [0.0, 0.196, 0.762, 1.133, 1.741, 1.936, 2.327, 2.739, 3.07, 3.441, 3.636, 3.832, 4.507, 4.702, 4.918, 5.195, 5.525, 5.916, 6.072], "d": 6.963}, "again": {"text": "Tap the balloon to play Sunny Meadow again.", "t": [0.0, 0.229, 0.458, 0.94, 1.145, 1.398, 1.833, 2.291], "d": 3.106}, "c_unicorn": {"text": "Unicorn! Unicorn starts with U.", "t": [0.0, 1.116, 1.893, 2.257, 2.564], "d": 2.911}, "c_dragon": {"text": "Dragon! Dragon starts with D.", "t": [0.0, 0.82, 1.404, 1.786, 2.108], "d": 2.465}, "c_dinosaur": {"text": "Dinosaur! Dinosaur starts with D.", "t": [0.0, 1.123, 1.92, 2.281, 2.585], "d": 2.934}, "c_puppy": {"text": "Puppy! Puppy starts with P.", "t": [0.0, 0.68, 1.11, 1.407, 1.657], "d": 2.087}, "c_kitty": {"text": "Kitty! Kitty starts with K.", "t": [0.0, 0.698, 1.139, 1.444, 1.701], "d": 2.142}, "c_lion": {"text": "Lion! Lion starts with L.", "t": [0.0, 0.703, 1.052, 1.467, 1.817], "d": 2.201}, "c_monkey": {"text": "Monkey! Monkey starts with M.", "t": [0.0, 0.723, 1.269, 1.628, 1.929], "d": 2.274}, "c_shark": {"text": "Shark! Shark starts with S.", "t": [0.0, 0.55, 0.918, 1.317, 1.653], "d": 2.059}, "f_bear": {"text": "You found a new friend! Bear is coming on our trip.", "t": [0.0, 0.227, 0.5, 0.68, 0.906, 1.453, 1.703, 1.906, 2.359, 2.562, 2.789], "d": 3.431}, "f_cat": {"text": "You found a new friend! Cat is coming on our trip.", "t": [0.0, 0.225, 0.497, 0.675, 0.9, 1.443, 1.668, 1.87, 2.32, 2.522, 2.747], "d": 3.384}, "f_frog": {"text": "You found a new friend! Frog is coming on our trip.", "t": [0.0, 0.237, 0.522, 0.71, 0.946, 1.517, 1.778, 1.99, 2.463, 2.676, 2.912], "d": 3.582}, "k_a": {"text": "You know the letter A!", "t": [0.0, 0.245, 0.516, 0.762, 1.253], "d": 1.718}, "k_b": {"text": "You know the letter B!", "t": [0.0, 0.276, 0.58, 0.856, 1.407], "d": 1.755}, "k_c": {"text": "You know the letter C!", "t": [0.0, 0.277, 0.584, 0.861, 1.416], "d": 1.636}, "k_d": {"text": "You know the letter D!", "t": [0.0, 0.271, 0.57, 0.841, 1.382], "d": 1.733}, "k_e": {"text": "You know the letter E!", "t": [0.0, 0.228, 0.48, 0.708, 1.164], "d": 1.728}, "k_f": {"text": "You know the letter F!", "t": [0.0, 0.269, 0.567, 0.836, 1.375], "d": 1.715}, "k_g": {"text": "You know the letter G!", "t": [0.0, 0.284, 0.598, 0.882, 1.45], "d": 1.812}, "k_h": {"text": "You know the letter H!", "t": [0.0, 0.287, 0.603, 0.89, 1.464], "d": 1.692}, "k_i": {"text": "You know the letter I!", "t": [0.0, 0.28, 0.59, 0.87, 1.431], "d": 1.654}, "k_j": {"text": "You know the letter J!", "t": [0.0, 0.295, 0.621, 0.916, 1.507], "d": 1.864}, "k_k": {"text": "You know the letter K!", "t": [0.0, 0.291, 0.612, 0.903, 1.485], "d": 1.716}, "k_l": {"text": "You know the letter L!", "t": [0.0, 0.263, 0.554, 0.817, 1.344], "d": 1.684}, "k_m": {"text": "You know the letter M!", "t": [0.0, 0.264, 0.555, 0.819, 1.348], "d": 1.848}, "k_n": {"text": "You know the letter N!", "t": [0.0, 0.255, 0.537, 0.793, 1.303], "d": 1.788}, "k_o": {"text": "You know the letter O!", "t": [0.0, 0.241, 0.507, 0.749, 1.231], "d": 1.689}, "k_p": {"text": "You know the letter P!", "t": [0.0, 0.263, 0.553, 0.816, 1.342], "d": 1.679}, "k_q": {"text": "You know the letter Q!", "t": [0.0, 0.277, 0.582, 0.858, 1.411], "d": 1.752}, "k_r": {"text": "You know the letter R!", "t": [0.0, 0.287, 0.604, 0.891, 1.466], "d": 1.694}, "k_s": {"text": "You know the letter S!", "t": [0.0, 0.291, 0.613, 0.904, 1.487], "d": 1.718}, "k_t": {"text": "You know the letter T!", "t": [0.0, 0.299, 0.629, 0.928, 1.526], "d": 1.763}, "k_u": {"text": "You know the letter U!", "t": [0.0, 0.29, 0.609, 0.899, 1.479], "d": 1.708}, "k_v": {"text": "You know the letter V!", "t": [0.0, 0.279, 0.586, 0.865, 1.422], "d": 1.765}, "k_w": {"text": "You know the letter W!", "t": [0.0, 0.306, 0.645, 0.951, 1.564], "d": 2.284}, "k_x": {"text": "You know the letter X!", "t": [0.0, 0.283, 0.595, 0.878, 1.444], "d": 1.668}, "k_y": {"text": "You know the letter Y!", "t": [0.0, 0.287, 0.604, 0.892, 1.466], "d": 1.694}, "k_z": {"text": "You know the letter Z!", "t": [0.0, 0.274, 0.576, 0.849, 1.397], "d": 1.738}};
var CHARS=[["🦄","Unicorn"],["🐉","Dragon"],["🦖","Dinosaur"],["🐶","Puppy"],["🐱","Kitty"],["🦁","Lion"],["🐵","Monkey"],["🦈","Shark"]];
var GAMES={three:["⭐","three"],collect:["🎈","drift"],rise:["☁️","rise"],feed:["🍓","feed"],big:["🌾","big"]};
var STOPS=[
 {x:70,y:640,k:"start",n:[1]},
 {x:185,y:640,k:"three",n:[2]},{x:300,y:600,k:"collect",n:[3]},{x:415,y:640,k:"friend",f:"🐻",fn:"bear",n:[4]},
 {x:530,y:600,k:"rise",n:[5]},{x:645,y:640,k:"three",n:[6]},{x:760,y:600,k:"chest",n:[7]},{x:875,y:560,k:"feed",n:[8]},
 {x:890,y:430,k:"big",n:[9]},{x:770,y:400,k:"fork",n:[10,11]},
 {x:650,y:320,k:"collect",n:[12]},{x:650,y:480,k:"rise",n:[12]},
 {x:525,y:400,k:"friend",f:"🐱",fn:"cat",n:[13]},{x:400,y:430,k:"three",n:[14]},{x:275,y:390,k:"feed",n:[15]},
 {x:160,y:320,k:"chest",n:[16]},{x:150,y:200,k:"collect",n:[17]},{x:270,y:140,k:"three",n:[18]},
 {x:395,y:180,k:"friend",f:"🐸",fn:"frog",n:[19]},{x:520,y:140,k:"rise",n:[20]},{x:645,y:175,k:"three",n:[21]},
 {x:770,y:140,k:"feed",n:[22]},{x:905,y:120,k:"gate",n:[]}
];
var NEED=13;
function $(id){ return document.getElementById(id); }
var NS="http://www.w3.org/2000/svg";
function el(tag,attrs,parent){ var e=document.createElementNS(NS,tag); for(var a in attrs) e.setAttribute(a,attrs[a]); if(parent) parent.appendChild(e); return e; }

/* ---------- page parts ---------- */
var css=document.createElement("style");
css.textContent='\
#adv{position:fixed;top:0;left:0;right:0;bottom:0;z-index:20;background:#8fd0fb;display:flex;flex-direction:column}\
#adv[hidden]{display:none!important}\
.a-top{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;flex:none;background:rgba(255,255,255,.55)}\
.a-meter{display:flex;align-items:center;flex-wrap:wrap}\
.a-meter i{display:inline-flex;align-items:center;justify-content:center;width:26px;height:30px;margin:2px;border-radius:7px;border:2px dashed #9fb0d0;font:700 18px/1 var(--letters);font-style:normal;color:#fff}\
.a-meter i.on{border:2px solid #23995a;background:#23995a}\
.a-awards{display:flex;align-items:center;font-size:28px}.a-awards span{margin-left:6px}\
.a-mapwrap{flex:1;min-height:0;display:flex}\
#a-map{width:100%;height:100%;display:block}\
.stop{cursor:pointer}\
.glow{animation:aglow 1.1s ease-in-out infinite;transform-box:fill-box;transform-origin:center}\
@keyframes aglow{50%{transform:scale(1.18)}}\
.a-owlbar{flex:none;display:flex;align-items:flex-end;padding:8px 14px 14px;height:150px}\
.a-owl{font-size:84px;line-height:1;flex:none}\
.a-owl.talk{animation:abob .5s ease-in-out infinite}\
@keyframes abob{50%{transform:translateY(-6px) rotate(-4deg)}}\
.a-think{position:relative;flex:1;margin-left:26px;margin-bottom:30px;background:#fff;border-radius:40px;padding:14px 22px;font:700 26px/1.35 var(--letters);box-shadow:0 5px 0 rgba(29,47,94,.15);min-height:72px}\
.a-think:before,.a-think:after{content:"";position:absolute;background:#fff;border-radius:50%;box-shadow:0 3px 0 rgba(29,47,94,.15)}\
.a-think:before{width:22px;height:22px;left:-20px;bottom:6px}.a-think:after{width:12px;height:12px;left:-36px;bottom:-4px}\
.a-think .w{color:#b4bfd6}.a-think .w.said{color:#1d2f5e}.a-think .w.now{color:#e5484d}\
.a-cover{position:absolute;top:0;left:0;right:0;bottom:150px;display:flex;align-items:center;justify-content:center;flex-direction:column;background:rgba(143,208,251,.92);z-index:2}\
.a-cover[hidden]{display:none!important}\
.a-begin{font-size:140px;line-height:1;animation:aglow 1.2s ease-in-out infinite}\
.a-pick{display:flex;flex-wrap:wrap;justify-content:center;max-width:520px}\
.a-pick button{font-size:58px;width:100px;height:100px;margin:8px;border-radius:26px;background:#fff;box-shadow:0 5px 0 rgba(29,47,94,.15)}\
.a-parade{font-size:70px;white-space:nowrap;animation:amarch 7s linear infinite}\
@keyframes amarch{from{transform:translateX(70vw)}to{transform:translateX(-70vw)}}\
.a-small{position:absolute;right:10px;bottom:6px;font-size:13px;color:#6b7aa3;text-decoration:underline;z-index:3}\
@media (prefers-reduced-motion:reduce){.glow,.a-owl.talk,.a-begin,.a-parade{animation:none}}';
document.head.appendChild(css);
var box=document.createElement("div"); box.id="adv";
box.innerHTML='<div class="a-top"><div class="a-meter" id="a-meter"></div><div class="a-awards" id="a-awards"></div></div>'+
 '<div class="a-mapwrap"><svg id="a-map" viewBox="0 0 1000 720" preserveAspectRatio="xMidYMid meet" aria-label="Sunny Meadow map"></svg></div>'+
 '<div class="a-owlbar"><button class="a-owl" id="a-owl" aria-label="Hear Hoot again">🦉</button><div class="a-think" id="a-think"></div></div>'+
 '<div class="a-cover" id="a-begin"><button class="a-begin" id="a-beginBtn" aria-label="Begin">🎈</button></div>'+
 '<div class="a-cover" id="a-pickBox" hidden><div class="a-pick" id="a-pick"></div></div>'+
 '<div class="a-cover" id="a-finale" hidden><div class="a-parade" id="a-parade"></div><button class="a-begin" id="a-againBtn" aria-label="Play this land again">🎈</button></div>'+
 '<button class="a-small" id="a-reset">Start the map over</button>';
document.body.appendChild(box);
[].forEach.call(document.querySelectorAll(".screen"),function(s){ s.classList.remove("on"); });

/* ---------- saved map progress, one per player ---------- */
var KEY="lb-map-"+LB.player();
var P;
function fresh(){ return {char:null,at:0,done:{0:true},friends:[],flags:0,told:[]}; }
try{ P=JSON.parse(localStorage.getItem(KEY)||"null"); }catch(e){}
if(!P||!P.done) P=fresh();
if(!P.told) P.told=LB.knownCaps();
function save(){ try{ localStorage.setItem(KEY,JSON.stringify(P)); }catch(e){} }

/* ---------- Hoot: every word lights up as he says it ---------- */
var bufs={}, owlToken=0, cur=null;
function load(key,cb){
  if(bufs[key]!==undefined){ cb(bufs[key]); return; }
  var a=LB.getAC(); if(!a){ cb(null); return; }
  var x=new XMLHttpRequest(); x.open("GET","owl/"+key+".mp3",true); x.responseType="arraybuffer";
  x.onload=function(){ try{ a.decodeAudioData(x.response,function(b){ bufs[key]=b; cb(b); },function(){ bufs[key]=null; cb(null); }); }catch(e){ cb(null); } };
  x.onerror=function(){ cb(null); }; x.send();
}
function stopOwl(){ owlToken++; if(cur){ try{ cur.onended=null; cur.stop(0); }catch(e){} cur=null; } $("a-owl").classList.remove("talk"); }
var lastKeys=[];
function hoot(keys,done){
  stopOwl(); LB.hush();
  var my=++owlToken, i=0, ac=LB.getAC();
  lastKeys=keys;
  $("a-owl").classList.add("talk");
  function next(){
    if(my!==owlToken) return;
    if(i>=keys.length){ $("a-owl").classList.remove("talk"); if(done) done(); return; }
    var key=keys[i++], line=OWL[key], bx=$("a-think"); bx.textContent="";
    if(!line){ next(); return; }
    var words=line.text.split(" ");
    var spans=words.map(function(w,j){ var s=document.createElement("span"); s.className="w"; s.textContent=w; bx.appendChild(s); if(j<words.length-1) bx.appendChild(document.createTextNode(" ")); return s; });
    load(key,function(buf){
      if(my!==owlToken) return;
      var start=0, dur=line.d, t0=Date.now();
      if(buf&&ac){ try{ var src=ac.createBufferSource(); src.buffer=buf; src.connect(ac.destination); src.start(0); cur=src; start=ac.currentTime; dur=buf.duration; }catch(e){ buf=null; } }
      (function tick(){
        if(my!==owlToken) return;
        var t=buf?ac.currentTime-start:(Date.now()-t0)/1000;
        for(var j=0;j<spans.length;j++){ var a=line.t[j], b=j+1<line.t.length?line.t[j+1]:dur; spans[j].className="w"+(t>=b?" said":t>=a?" now":""); }
        if(t<dur+0.05) requestAnimationFrame(tick); else { spans.forEach(function(s){ s.className="w said"; }); setTimeout(next,450); }
      })();
    });
  }
  next();
}
$("a-owl").addEventListener("click",function(){ LB.getAC(); if(lastKeys.length) hoot(lastKeys); });

/* ---------- drawing the land ---------- */
var svg, seed=7;
function rnd(){ seed=(seed*16807)%2147483647; return seed/2147483647; }
function nearPath(x,y,d){ return STOPS.some(function(s){ return Math.abs(s.x-x)<d&&Math.abs(s.y-y)<d; }) || pathPts.some(function(p){ return Math.abs(p[0]-x)<d*0.7&&Math.abs(p[1]-y)<d*0.7; }); }
var pathPts=[];
function drawLand(){
  svg=$("a-map"); svg.textContent=""; seed=7; pathPts=[];
  var defs=el("defs",{},svg);
  var g=el("linearGradient",{id:"grass",x1:0,y1:0,x2:0,y2:1},defs);
  el("stop",{offset:0,"stop-color":"#9fdc7c"},g); el("stop",{offset:1,"stop-color":"#6cc25a"},g);
  var cp=el("clipPath",{id:"land"},defs); el("rect",{x:0,y:0,width:1000,height:720,rx:34},cp);
  el("rect",{x:0,y:0,width:1000,height:720,rx:34,fill:"url(#grass)"},svg);
  var hills=el("g",{"clip-path":"url(#land)"},svg);
  /* hills and the pond */
  el("ellipse",{cx:230,cy:40,rx:300,ry:90,fill:"#86cf6c"},hills);
  el("ellipse",{cx:760,cy:30,rx:340,ry:80,fill:"#7cc864"},hills);
  el("path",{d:"M430 250 q60 -55 140 -20 q70 30 30 75 q-50 45 -140 25 q-80 -25 -30 -80z",fill:"#5fb8ef",stroke:"#8fd3ff","stroke-width":8},svg);
  el("text",{x:505,y:285,"font-size":34,"text-anchor":"middle"},svg).textContent="🦆";
  /* the path, built from each stop to the ones it leads to */
  STOPS.forEach(function(s){ s.n.forEach(function(j){ var t=STOPS[j];
    for(var q=0;q<=10;q++) pathPts.push([s.x+(t.x-s.x)*q/10,s.y+(t.y-s.y)*q/10]);
    el("line",{x1:s.x,y1:s.y,x2:t.x,y2:t.y,stroke:"#c9a46a","stroke-width":30,"stroke-linecap":"round"},svg);
  }); });
  STOPS.forEach(function(s){ s.n.forEach(function(j){ var t=STOPS[j];
    el("line",{x1:s.x,y1:s.y,x2:t.x,y2:t.y,stroke:"#f4dfb0","stroke-width":22,"stroke-linecap":"round"},svg);
    el("line",{x1:s.x,y1:s.y,x2:t.x,y2:t.y,stroke:"#fff","stroke-width":5,"stroke-dasharray":"1 16","stroke-linecap":"round",opacity:.8},svg);
  }); });
  /* trees and flowers, kept off the path */
  for(var i=0;i<160;i++){
    var x=20+rnd()*960, y=60+rnd()*640;
    if(nearPath(x,y,48)||(x>410&&x<640&&y>220&&y<320)) continue;
    if(rnd()<0.33){ el("rect",{x:x-4,y:y,width:8,height:16,fill:"#8a5a32"},svg); el("circle",{cx:x,cy:y-6,r:15+rnd()*6,fill:rnd()<.5?"#3f9a48":"#4aa84f"},svg); }
    else { var c=["#ff7eb6","#ffd43b","#fff","#b197fc"][Math.floor(rnd()*4)]; el("circle",{cx:x,cy:y,r:4,fill:c},svg); el("circle",{cx:x,cy:y,r:1.6,fill:"#f59f00"},svg); }
  }
  drawStops();
}
function drawBalloon(x,y,parent){       /* the hot-air balloon at the start */
  var g=el("g",{transform:"translate("+x+","+y+")"},parent);
  el("path",{d:"M0 -78 c-30 0 -40 22 -40 40 c0 22 26 38 34 48 h12 c8 -10 34 -26 34 -48 c0 -18 -10 -40 -40 -40z",fill:"#e5484d"},g);
  el("path",{d:"M0 -78 c-12 0 -16 22 -16 40 c0 22 10 38 12 48 h8 c2 -10 12 -26 12 -48 c0 -18 -4 -40 -16 -40z",fill:"#ffc93c"},g);
  el("rect",{x:-9,y:16,width:18,height:12,rx:3,fill:"#8a5a32"},g);
  for(var f=0;f<P.flags;f++) el("path",{d:"M"+(-36+f*16)+" -28 l10 4 l-10 4z",fill:["#2f7de1","#23995a","#8a4fd3"][f%3]},g);
  return g;
}
function drawGate(x,y,open,parent){
  var g=el("g",{transform:"translate("+x+","+y+")"},parent);
  el("rect",{x:-46,y:-56,width:16,height:76,fill:"#e36f0f"},g); el("rect",{x:30,y:-56,width:16,height:76,fill:"#e36f0f"},g);
  el("path",{d:"M-50 -50 q50 -50 100 0",fill:"none",stroke:"#d6409f","stroke-width":14},g);
  el("path",{d:"M-38 -86 v-22 l18 7 l-18 7",fill:"#2f7de1"},g); el("path",{d:"M38 -86 v-22 l18 7 l-18 7",fill:"#ffc93c"},g);
  if(!open){ el("rect",{x:-30,y:-30,width:60,height:50,fill:"#8a5a32",rx:4},g); el("text",{x:0,y:4,"font-size":26,"text-anchor":"middle"},g).textContent="🔒"; }
  else el("text",{x:0,y:4,"font-size":34,"text-anchor":"middle"},g).textContent="🎉";
  return g;
}
function drawMill(x,y,parent){
  var g=el("g",{transform:"translate("+x+","+y+")"},parent);
  el("path",{d:"M-18 20 l6 -62 h24 l6 62z",fill:"#f1e3c6",stroke:"#8a5a32","stroke-width":3},g);
  var b=el("g",{transform:"translate(0,-42)"},g);
  for(var a=0;a<4;a++) el("rect",{x:-4,y:-46,width:8,height:46,fill:"#fff",stroke:"#8a5a32","stroke-width":2,transform:"rotate("+(a*90+20)+")"},b);
  if(!window.matchMedia||!matchMedia("(prefers-reduced-motion: reduce)").matches)
    el("animateTransform",{attributeName:"transform",type:"rotate",from:"0",to:"360",dur:"9s",repeatCount:"indefinite",additive:"sum"},b);
  return g;
}
function nextStops(){ var out=[]; STOPS.forEach(function(s,i){ if(P.done[i]) s.n.forEach(function(j){ if(!P.done[j]&&out.indexOf(j)<0&&!blocked(j)) out.push(j); }); }); return out; }
function blocked(j){ return (j===10&&P.done[11])||(j===11&&P.done[10]); }
function known(){ return LB.knownCaps(); }
function drawStops(){
  var old=$("a-stops"); if(old) old.parentNode.removeChild(old);
  var layer=el("g",{id:"a-stops"},svg), nxt=nextStops();
  STOPS.forEach(function(s,i){
    var done=!!P.done[i], open=nxt.indexOf(i)>=0, g;
    if(s.k==="start") g=drawBalloon(s.x,s.y,layer);
    else if(s.k==="gate") g=drawGate(s.x,s.y,known().length>=NEED&&(open||done),layer);
    else if(s.k==="big") g=drawMill(s.x,s.y,layer);
    else {
      g=el("g",{transform:"translate("+s.x+","+s.y+")"},layer);
      var fill=done?"#ffc93c":open?"#fff":"#e7ecf5";
      if(s.k==="friend"){ el("path",{d:"M-26 -4 l26 -24 l26 24 v26 h-52z",fill:done?"#ffc93c":"#fff",stroke:"#8a5a32","stroke-width":3},g); el("text",{x:0,y:16,"font-size":24,"text-anchor":"middle"},g).textContent=done?s.f:"🏠"; }
      else if(s.k==="chest"){ el("circle",{r:26,fill:fill,stroke:"#8a5a32","stroke-width":3},g); el("text",{x:0,y:9,"font-size":26,"text-anchor":"middle"},g).textContent=done?"✨":"🎁"; }
      else if(s.k==="fork"){ el("rect",{x:-3,y:-10,width:6,height:30,fill:"#8a5a32"},g); el("path",{d:"M-24 -26 h34 l8 8 l-8 8 h-34z",fill:"#f4dfb0",stroke:"#8a5a32","stroke-width":2},g); el("path",{d:"M24 -6 h-34 l-8 8 l8 8 h34z",fill:"#f4dfb0",stroke:"#8a5a32","stroke-width":2},g); }
      else { el("circle",{r:26,fill:fill,stroke:done?"#c98a00":"#8a5a32","stroke-width":3},g);
        el("text",{x:0,y:9,"font-size":done?26:22,"text-anchor":"middle","font-weight":700,fill:"#1d2f5e"},g).textContent=done?"✓":GAMES[s.k][0]; }
      if(!done&&!open) g.setAttribute("opacity",.55);
    }
    if(open&&!done){ var ring=el("circle",{cx:s.x,cy:s.y,r:36,fill:"none",stroke:"#fff","stroke-width":6,"class":"glow"},layer); layer.insertBefore(ring,g); }
    g.setAttribute("class","stop");
    g.addEventListener("click",function(){ tapStop(i); });
  });
  var me=STOPS[P.at];
  var av=el("g",{id:"a-avatar",transform:"translate("+me.x+","+(me.y-40)+")"},layer);
  el("ellipse",{cx:0,cy:40,rx:20,ry:6,fill:"rgba(0,0,0,.2)"},av);
  el("circle",{r:26,fill:"#fff",stroke:"#1d2f5e","stroke-width":3},av);
  el("text",{x:0,y:11,"font-size":32,"text-anchor":"middle"},av).textContent=P.char||"🦄";
  drawTop();
}
function drawTop(){
  var m=$("a-meter"); m.textContent="";
  var k=known();
  for(var i=0;i<NEED;i++){ var x=document.createElement("i"); if(i<k.length){ x.className="on"; x.textContent=k[i].toUpperCase(); } m.appendChild(x); }
  var a=$("a-awards"); a.textContent="";
  P.friends.forEach(function(f){ var s=document.createElement("span"); s.textContent=f; a.appendChild(s); });
  for(var j=0;j<P.flags;j++){ var s2=document.createElement("span"); s2.textContent="🚩"; a.appendChild(s2); }
}

/* ---------- moving and playing ---------- */
var busy=false;
function walk(to,done){
  var a=STOPS[P.at], b=STOPS[to], av=$("a-avatar"), t0=Date.now(), dur=a===b?1:700;
  (function step(){
    var t=Math.min(1,(Date.now()-t0)/dur), hop=Math.sin(t*Math.PI*3)*8;
    av.setAttribute("transform","translate("+(a.x+(b.x-a.x)*t)+","+(a.y+(b.y-a.y)*t-40-Math.abs(hop))+")");
    if(t<1) requestAnimationFrame(step); else { P.at=to; save(); done(); }
  })();
}
function play(kind,i,after){          /* Hoot introduces the stop, then the mini-game opens full screen */
  var intro={three:"i_three",drift:"i_drift",rise:"i_rise",feed:"i_feed",big:"big"}[kind];
  busy=true;
  hoot([intro],function(){
    stopOwl(); $("adv").hidden=true;
    LB.startStop(kind,function(ok){
      $("adv").hidden=false; busy=false;
      if(!ok){ drawStops(); hoot(["back"]); return; }
      after();
    });
  });
}
function newLetters(){                  /* letters mastered since last time, each one fills an Alphabet Book page */
  var k=known(), add=k.filter(function(l){ return P.told.indexOf(l)<0; });
  P.told=P.told.concat(add); save();
  var keys=add.slice(0,2).map(function(l){ return "k_"+l; });
  if(keys.length) keys.push("book");
  return keys;
}
function tapStop(i){
  LB.getAC();
  if(busy) return;
  var s=STOPS[i];
  if(P.done[i]) return;
  if(nextStops().indexOf(i)<0){ hoot(["tap"]); return; }
  busy=true;
  walk(i,function(){
    busy=false;
    if(s.k==="friend"){ P.done[i]=true; P.friends.push(s.f); save(); drawStops(); hoot(["f_"+s.fn]); return; }
    if(s.k==="chest"){ P.done[i]=true; P.flags++; save(); drawStops(); hoot(["chest"]); return; }
    if(s.k==="fork"){ P.done[i]=true; save(); drawStops(); hoot(["fork"]); return; }
    if(s.k==="gate"){
      if(known().length<NEED){       /* not enough letters yet: a practice stop instead */
        busy=true;
        hoot(["gate","practice"],function(){ busy=false; play("three",i,function(){
          drawStops(); var nl=newLetters();
          hoot(nl.concat(known().length>=NEED?["open"]:["gate"]));
        }); });
        return;
      }
      P.done[i]=true; save(); drawStops(); finale(); return;
    }
    play(GAMES[s.k][1],i,function(){
      P.done[i]=true; save(); drawStops();
      var nl=newLetters();
      hoot(nl.concat([Math.random()<.5?"done1":"done2"]));
    });
  });
}
function finale(){
  var pr=$("a-parade"); pr.textContent=(P.char||"🦄")+" "+P.friends.join(" ")+" 🌼🌸🌼";
  $("a-finale").hidden=false;
  hoot(["finale","again"]);
}
$("a-againBtn").addEventListener("click",function(){
  var keep={char:P.char,told:P.told}; P=fresh(); P.char=keep.char; P.told=keep.told; save();
  $("a-finale").hidden=true; drawStops(); hoot(["welcome","tap"]);
});

/* ---------- starting ---------- */
CHARS.forEach(function(c){
  var b=document.createElement("button"); b.textContent=c[0]; b.setAttribute("aria-label",c[1]);
  b.addEventListener("click",function(){
    LB.getAC(); P.char=c[0]; save(); $("a-pickBox").hidden=true; drawStops();
    hoot(["c_"+c[1].toLowerCase(),"welcome","tap"]);
  });
  $("a-pick").appendChild(b);
});
$("a-beginBtn").addEventListener("click",function(){   /* the first tap also switches on the sound */
  LB.getAC(); $("a-begin").hidden=true;
  if(!P.char){ $("a-pickBox").hidden=false; hoot(["hello","choose"]); }
  else hoot(["hello","tap"]);
});
var resetArmed=false;
$("a-reset").addEventListener("click",function(){
  if(!resetArmed){ resetArmed=true; this.textContent="Tap again to start the map over"; return; }
  try{ localStorage.removeItem(KEY); }catch(e){} location.reload();
});
drawLand();
})();
