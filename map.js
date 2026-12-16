/* Adventure map: the whole land on one screen. Each stop runs a real mini-game from the game page.
   Only active when the address ends in #adventure, so the normal game is unchanged. */
(function(){
"use strict";
if(location.hash!=="#adventure"||!window.LB) return;
var OWL={"hello": {"text": "Hi there! I'm Hoot.", "t": [0.0, 0.21, 0.913, 1.124], "d": 1.641}, "choose": {"text": "Who wants to come on an adventure with us? Tap a friend!", "t": [0.0, 0.178, 0.393, 0.552, 0.871, 1.031, 1.191, 1.847, 2.044, 2.541, 2.845, 3.085], "d": 3.61}, "welcomeback": {"text": "Welcome back! Tap the shiny spot, and let's keep going.", "t": [0.0, 0.576, 1.177, 1.437, 1.698, 2.192, 2.672, 2.967, 3.293, 3.619], "d": 3.975}, "welcome": {"text": "This is Sunny Meadow. Our animal friends are getting ready for the Big Letter Festival, and they need our help!", "t": [0.0, 0.265, 0.481, 0.938, 1.876, 2.057, 2.543, 2.799, 3.104, 3.484, 3.827, 4.008, 4.189, 4.37, 4.731, 5.632, 5.84, 6.069, 6.299, 6.507], "d": 7.011}, "tap": {"text": "See the shiny spot? Tap it, and let's go!", "t": [0.0, 0.249, 0.499, 0.972, 1.523, 1.772, 2.134, 2.383, 2.658], "d": 3.157}, "done1": {"text": "You did it! Let's see what's next.", "t": [0.0, 0.207, 0.414, 0.788, 1.146, 1.47, 1.861], "d": 2.219}, "done2": {"text": "Great job! Off we go.", "t": [0.0, 0.518, 1.157, 1.46, 1.731], "d": 2.133}, "back": {"text": "That's okay. Tap the shiny spot when you're ready.", "t": [0.0, 0.373, 1.232, 1.449, 1.666, 2.077, 2.316, 2.555, 2.966], "d": 3.377}, "chest": {"text": "Ooh, a present! It's a sticker for your notebook.", "t": [0.0, 0.317, 0.479, 1.135, 1.34, 1.502, 1.932, 2.137, 2.362], "d": 3.326}, "big": {"text": "Whoa, it's the big windmill! This one is a little harder. I know you can do it!", "t": [0.0, 0.352, 0.565, 0.778, 0.991, 1.696, 1.931, 2.291, 2.482, 2.651, 3.076, 3.737, 3.906, 4.141, 4.354, 4.567, 4.758], "d": 5.184}, "gate": {"text": "Here's the Festival Gate. It opens when you know ten big letters.", "t": [0.0, 0.358, 0.547, 1.094, 1.885, 2.128, 2.642, 2.941, 3.212, 3.512, 3.783, 4.054], "d": 4.624}, "practice": {"text": "Let's practice a few more letters together.", "t": [0.0, 0.238, 0.864, 1.035, 1.251, 1.638, 2.092], "d": 2.718}, "open": {"text": "You know ten big letters! Look, the gate is opening!", "t": [0.0, 0.258, 0.542, 0.8, 1.058, 1.904, 2.322, 2.524, 2.886, 3.067], "d": 3.632}, "fork": {"text": "Hmm, the path splits. Which way should we go?", "t": [0.0, 0.405, 0.665, 0.953, 1.582, 1.897, 2.158, 2.5, 2.733], "d": 3.255}, "book": {"text": "Look! It goes in your notebook.", "t": [0.0, 0.499, 0.702, 0.951, 1.154, 1.404], "d": 2.19}, "i_three": {"text": "Let's answer three questions!", "t": [0.0, 0.336, 0.945, 1.313], "d": 2.14}, "i_drift": {"text": "Let's collect some balloons!", "t": [0.0, 0.273, 0.794, 1.238], "d": 1.906}, "i_rise": {"text": "The balloons are floating up! Catch the right ones.", "t": [0.0, 0.204, 0.656, 1.001, 1.452, 2.089, 2.384, 2.628, 2.923], "d": 3.362}, "i_feed": {"text": "Somebody's hungry! Let's feed them the right balloons.", "t": [0.0, 0.774, 1.509, 1.772, 2.036, 2.299, 2.538, 2.826], "d": 3.479}, "finale": {"text": "You finished Sunny Meadow! The flowers are ready for the festival. Let's have a parade!", "t": [0.0, 0.187, 0.727, 1.081, 1.795, 1.976, 2.357, 2.662, 3.006, 3.187, 3.368, 4.232, 4.435, 4.765, 4.91], "d": 5.543}, "again": {"text": "Pop the balloon to play again.", "t": [0.0, 0.243, 0.486, 0.997, 1.215, 1.483], "d": 2.213}, "restart": {"text": "Okay! Let's start Sunny Meadow from the beginning.", "t": [0.0, 0.826, 1.051, 1.296, 1.682, 2.089, 2.314, 2.517], "d": 3.128}, "c_unicorn": {"text": "Unicorn! Ooh, here's something fun. Unicorn starts with the letter U!", "t": [0.0, 0.988, 1.557, 1.901, 2.446, 3.013, 3.621, 3.906, 4.146, 4.364, 4.799], "d": 5.1}, "c_dragon": {"text": "Dragon! Ooh, here's something fun. Dragon starts with the letter D!", "t": [0.0, 0.67, 1.006, 1.415, 2.063, 2.518, 2.95, 3.233, 3.471, 3.687, 4.119], "d": 4.658}, "c_dinosaur": {"text": "Dinosaur! Ooh, here's something fun. Dinosaur starts with the letter D!", "t": [0.0, 0.986, 1.558, 1.91, 2.467, 3.066, 3.717, 4.012, 4.26, 4.485, 4.935], "d": 5.253}, "c_puppy": {"text": "Puppy! Ooh, here's something fun. Puppy starts with the letter P!", "t": [0.0, 0.619, 0.939, 1.33, 1.949, 2.383, 2.775, 3.045, 3.273, 3.479, 3.892], "d": 4.283}, "c_kitty": {"text": "Kitty! Ooh, here's something fun. Kitty starts with the letter K!", "t": [0.0, 0.604, 0.917, 1.299, 1.903, 2.327, 2.709, 2.973, 3.195, 3.396, 3.799], "d": 4.181}, "c_lion": {"text": "Lion! Ooh, here's something fun. Lion starts with the letter L!", "t": [0.0, 0.518, 0.883, 1.328, 2.033, 2.527, 2.786, 3.093, 3.352, 3.587, 4.057], "d": 4.629}, "c_monkey": {"text": "Monkey! Ooh, here's something fun. Monkey starts with the letter M!", "t": [0.0, 0.664, 0.996, 1.401, 2.043, 2.493, 2.921, 3.201, 3.437, 3.651, 4.079], "d": 4.607}, "c_shark": {"text": "Shark! Ooh, here's something fun. Shark starts with the letter S!", "t": [0.0, 0.526, 0.879, 1.311, 1.994, 2.473, 2.747, 3.046, 3.297, 3.525, 3.98], "d": 4.412}, "j_bear": {"text": "Yay! Bear is coming with us.", "t": [0.0, 0.445, 0.679, 0.869, 1.293, 1.526], "d": 1.95}, "m_bear": {"text": "Someone needs our help over there!", "t": [0.0, 0.621, 0.89, 1.112, 1.358, 1.756], "d": 2.605}, "j_cat": {"text": "Yay! Cat is coming with us.", "t": [0.0, 0.45, 0.664, 0.856, 1.284, 1.521], "d": 1.949}, "m_cat": {"text": "Someone needs our help over there!", "t": [0.0, 0.621, 0.89, 1.112, 1.358, 1.756], "d": 2.605}, "j_rabbit": {"text": "Yay! Rabbit is coming with us.", "t": [0.0, 0.445, 0.868, 1.057, 1.48, 1.713], "d": 2.136}, "m_rabbit": {"text": "Someone needs our help over there!", "t": [0.0, 0.621, 0.89, 1.112, 1.358, 1.756], "d": 2.605}, "k_a": {"text": "Guess what? You know the letter A!", "t": [0.0, 0.396, 0.952, 1.18, 1.43, 1.658, 2.112], "d": 2.292}, "k_b": {"text": "Guess what? You know the letter B!", "t": [0.0, 0.379, 0.923, 1.152, 1.406, 1.635, 2.094], "d": 2.276}, "k_c": {"text": "Guess what? You know the letter C!", "t": [0.0, 0.375, 0.926, 1.14, 1.377, 1.591, 2.02], "d": 2.322}, "k_d": {"text": "Guess what? You know the letter D!", "t": [0.0, 0.378, 0.921, 1.136, 1.374, 1.589, 2.019], "d": 2.314}, "k_e": {"text": "Guess what? You know the letter E!", "t": [0.0, 0.365, 0.896, 1.123, 1.374, 1.602, 2.056], "d": 2.36}, "k_f": {"text": "Guess what? You know the letter F!", "t": [0.0, 0.364, 0.9, 1.109, 1.339, 1.548, 1.965], "d": 2.273}, "k_g": {"text": "Guess what? You know the letter G!", "t": [0.0, 0.376, 0.946, 1.178, 1.434, 1.665, 2.129], "d": 2.437}, "k_h": {"text": "Guess what? You know the letter H!", "t": [0.0, 0.383, 0.951, 1.166, 1.403, 1.618, 2.048], "d": 2.341}, "k_i": {"text": "Guess what? You know the letter I!", "t": [0.0, 0.383, 0.928, 1.161, 1.419, 1.652, 2.118], "d": 2.302}, "k_j": {"text": "Guess what? You know the letter J!", "t": [0.0, 0.377, 0.945, 1.198, 1.477, 1.73, 2.235], "d": 2.436}, "k_k": {"text": "Guess what? You know the letter K!", "t": [0.0, 0.383, 0.927, 1.163, 1.423, 1.659, 2.131], "d": 2.318}, "k_l": {"text": "Guess what? You know the letter L!", "t": [0.0, 0.384, 0.928, 1.134, 1.361, 1.567, 1.979], "d": 2.283}, "k_m": {"text": "Guess what? You know the letter M!", "t": [0.0, 0.384, 0.927, 1.167, 1.432, 1.673, 2.153], "d": 2.344}, "k_n": {"text": "Guess what? You know the letter N!", "t": [0.0, 0.37, 0.902, 1.136, 1.393, 1.627, 2.094], "d": 2.279}, "k_o": {"text": "Guess what? You know the letter O!", "t": [0.0, 0.371, 0.902, 1.136, 1.394, 1.628, 2.095], "d": 2.281}, "k_p": {"text": "Guess what? You know the letter P!", "t": [0.0, 0.396, 0.952, 1.167, 1.405, 1.621, 2.053], "d": 2.345}, "k_q": {"text": "Guess what? You know the letter Q!", "t": [0.0, 0.38, 0.923, 1.152, 1.404, 1.632, 2.089], "d": 2.393}, "k_r": {"text": "Guess what? You know the letter R!", "t": [0.0, 0.384, 0.927, 1.142, 1.379, 1.594, 2.023], "d": 2.318}, "k_s": {"text": "Guess what? You know the letter S!", "t": [0.0, 0.335, 0.901, 1.138, 1.399, 1.636, 2.109], "d": 2.296}, "k_t": {"text": "Guess what? You know the letter T!", "t": [0.0, 0.362, 0.901, 1.126, 1.373, 1.597, 2.046], "d": 2.345}, "k_u": {"text": "Guess what? You know the letter U!", "t": [0.0, 0.379, 0.922, 1.141, 1.383, 1.602, 2.041], "d": 2.357}, "k_v": {"text": "Guess what? You know the letter V!", "t": [0.0, 0.39, 0.946, 1.164, 1.405, 1.623, 2.059], "d": 2.359}, "k_w": {"text": "Guess what? You know the letter W!", "t": [0.0, 0.381, 0.946, 1.215, 1.511, 1.78, 2.317], "d": 2.66}, "k_x": {"text": "Guess what? You know the letter X!", "t": [0.0, 0.336, 0.901, 1.134, 1.392, 1.625, 2.092], "d": 2.277}, "k_y": {"text": "Guess what? You know the letter Y!", "t": [0.0, 0.392, 0.947, 1.162, 1.4, 1.615, 2.046], "d": 2.344}, "k_z": {"text": "Guess what? You know the letter Z!", "t": [0.0, 0.374, 0.948, 1.167, 1.409, 1.628, 2.067], "d": 2.361}};
var CHARS=[["🦄","Unicorn"],["🐉","Dragon"],["🦖","Dinosaur"],["🐶","Puppy"],["🐱","Kitty"],["🦁","Lion"],["🐵","Monkey"],["🦈","Shark"]];
var GAMES={three:["⭐","three"],collect:["🎈","drift"],rise:["☁️","rise"],feed:["🍓","feed"],big:["🌾","big"]};
/* friends wait at the feed stops: each asks for a food, and the food's first letter is the one to find */
var FRIENDS={
  bear:{id:"bear",e:"🐻",name:"Bear",foods:[["honey","🍯"],["apples","🍎"],["bananas","🍌"]]},
  cat:{id:"cat",e:"🐱",name:"Cat",foods:[["milk","🥛"],["fish","🐟"],["tuna","🐟"]]},
  rabbit:{id:"rabbit",e:"🐰",name:"Rabbit",foods:[["carrots","🥕"],["grapes","🍇"],["lettuce","🥗"]]}
};
var STICKERS=["🌈","⭐","🌻","🍓","🍦","🍩","🎂","🍭","🚀","🚂","⚽","🎨","👑","💎","🎁","🌙","🦋","🐞","🐝","🍉","🍒","🌸","🎸","🏀","🚁","🦄","🐳","🐬","🦕","🍕"];
var STOPS=[
 {x:80,y:630,k:"start",n:[1]},
 {x:215,y:630,k:"three",n:[2]},{x:350,y:595,k:"collect",n:[3]},{x:485,y:630,k:"feed",fr:"bear",n:[4]},
 {x:620,y:595,k:"chest",n:[5]},{x:755,y:630,k:"rise",n:[6]},{x:880,y:500,k:"big",n:[7]},{x:770,y:400,k:"fork",n:[8,9]},
 {x:640,y:320,k:"collect",n:[10]},{x:640,y:470,k:"three",n:[10]},
 {x:510,y:400,k:"feed",fr:"cat",n:[11]},{x:370,y:410,k:"rise",n:[12]},{x:240,y:340,k:"chest",n:[13]},
 {x:250,y:200,k:"feed",fr:"rabbit",n:[14]},{x:420,y:150,k:"three",n:[15]},{x:600,y:170,k:"collect",n:[16]},
 {x:830,y:140,k:"gate",n:[]}
];
var NEED=10;
function $(id){ return document.getElementById(id); }
var NS="http://www.w3.org/2000/svg";
function el(tag,attrs,parent){ var e=document.createElementNS(NS,tag); for(var a in attrs) e.setAttribute(a,attrs[a]); if(parent) parent.appendChild(e); return e; }

/* ---------- page parts ---------- */
var css=document.createElement("style");
css.textContent='\
#adv{position:fixed;top:0;left:0;right:0;bottom:0;z-index:20;background:#8fd0fb;display:flex;flex-direction:column}\
#adv[hidden]{display:none!important}\
.a-top{display:flex;align-items:center;padding:8px 14px;flex:none;background:rgba(255,255,255,.55)}\
.a-top>*+*{margin-left:12px}\
.a-restart{flex:none;background:#fff;border-radius:16px;padding:8px 14px;font-size:17px;font-weight:600;box-shadow:0 3px 0 rgba(29,47,94,.15)}\
.a-meter{display:flex;align-items:center;flex-wrap:wrap;flex:1}\
.a-meter i{display:inline-flex;align-items:center;justify-content:center;width:26px;height:30px;margin:2px;border-radius:7px;border:2px dashed #9fb0d0;font:700 18px/1 var(--letters);font-style:normal;color:#fff}\
.a-meter i.on{border:2px solid #23995a;background:#23995a}\
.a-tbtn{flex:none;font-size:34px;width:56px;height:52px;border-radius:16px;background:#fff;box-shadow:0 3px 0 rgba(29,47,94,.15)}\
.a-tbtn.off{opacity:.4}\
.a-tbtn.new{animation:ablink .8s ease-in-out infinite}\
@keyframes ablink{50%{background:#ffc93c;transform:scale(1.15)}}\
.a-fly{position:fixed;z-index:40;pointer-events:none;transition:transform .9s cubic-bezier(.5,-.3,.6,1),opacity .9s;display:flex;align-items:center;justify-content:center;background:#fff;border-radius:24px;box-shadow:0 6px 0 rgba(29,47,94,.2);font:700 64px/1 var(--letters);padding:10px 16px;color:#1d2f5e}\
.a-fly small{font-size:48px;margin-left:8px}\
#a-note{position:fixed;top:0;left:0;right:0;bottom:0;z-index:30;background:rgba(29,47,94,.55);display:flex;align-items:center;justify-content:center;padding:14px}\
#a-note[hidden]{display:none!important}\
.a-paper{background:#fffdf3;border-radius:26px;border:6px solid #ffc93c;max-width:860px;width:100%;max-height:100%;overflow:auto;padding:16px 18px;position:relative}\
.a-paper h3{margin:4px 0 10px;font-size:26px}\
.a-close{position:absolute;right:12px;top:10px;font-size:30px;width:52px;height:52px;border-radius:50%;background:#fde3e4}\
.a-letters{display:flex;flex-wrap:wrap}\
.a-lt{width:86px;height:92px;margin:5px;border-radius:16px;border:3px dashed #d9cfa8;display:flex;flex-direction:column;align-items:center;justify-content:center;font:700 30px/1 var(--letters);color:#cfc6a3}\
.a-lt.on{border:3px solid #23995a;background:#fff;color:#1d2f5e}\
.a-lt small{font-size:30px;margin-top:4px}\
.a-stk{display:flex;flex-wrap:wrap;font-size:46px;min-height:60px}\
.a-stk span{margin:4px}\
.a-main{flex:1;min-height:0;display:flex}\
.a-side{flex:none;width:250px;display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;padding:10px 4px 12px 14px}\
.a-think{position:relative;background:#fff;border-radius:28px;padding:14px 18px;font:700 23px/1.35 var(--letters);box-shadow:0 4px 0 rgba(29,47,94,.15);margin-bottom:34px}\
.a-think:empty{visibility:hidden}\
.a-think:before,.a-think:after{content:"";position:absolute;background:#fff;border-radius:50%}\
.a-think:before{width:20px;height:20px;left:46px;bottom:-22px}.a-think:after{width:11px;height:11px;left:34px;bottom:-36px}\
.a-think .w{color:#b4bfd6}.a-think .w.said{color:#1d2f5e}.a-think .w.now{color:#e5484d}\
.a-owl{font-size:96px;line-height:1;flex:none}\
.a-owl.talk{animation:abob .5s ease-in-out infinite}\
@keyframes abob{50%{transform:translateY(-6px) rotate(-4deg)}}\
.a-mapwrap{flex:1;min-width:0;min-height:0;display:flex;position:relative}\
#a-map{width:100%;height:100%;display:block}\
@media (orientation:portrait){\
 .a-main{flex-direction:column}\
 .a-side{width:auto;flex-direction:row-reverse;justify-content:flex-end;align-items:center;padding:6px 14px 12px}\
 .a-think{flex:0 1 560px;margin:0 0 0 30px}\
 .a-think:before{left:-18px;bottom:auto;top:50%}.a-think:after{left:-32px;bottom:auto;top:66%}\
}\
.stop{cursor:pointer}\
.glow{animation:aglow 1.1s ease-in-out infinite;transform-box:fill-box;transform-origin:center}\
@keyframes aglow{50%{transform:scale(1.18)}}\
.a-cover{position:absolute;top:0;left:0;right:0;bottom:0;display:flex;align-items:center;justify-content:center;flex-direction:column;background:rgba(143,208,251,.94);z-index:2}\
.a-cover[hidden]{display:none!important}\
.a-title{font-size:52px;font-weight:700;margin:0 0 6px;text-align:center}\
.a-title span{color:#e5484d}\
.a-popwrap{position:relative}\
.a-begin{font-size:150px;line-height:1;animation:aglow 1.2s ease-in-out infinite}\
.a-begin.popped{animation:apop .35s forwards}\
@keyframes apop{50%{transform:scale(1.35)}100%{transform:scale(0);opacity:0}}\
.a-hand{position:absolute;right:-30px;bottom:-14px;font-size:64px;animation:apoke 1.2s ease-in-out infinite;pointer-events:none}\
@keyframes apoke{0%,100%{transform:translate(14px,14px)}50%{transform:translate(0,0)}}\
.a-pick{display:flex;flex-wrap:wrap;justify-content:center;max-width:520px}\
.a-pick button{font-size:58px;width:100px;height:100px;margin:8px;border-radius:26px;background:#fff;box-shadow:0 5px 0 rgba(29,47,94,.15)}\
.a-parade{font-size:70px;white-space:nowrap;animation:amarch 7s linear infinite}\
@keyframes amarch{from{transform:translateX(60vw)}to{transform:translateX(-60vw)}}\
@media (prefers-reduced-motion:reduce){.glow,.a-owl.talk,.a-begin,.a-parade,.a-hand{animation:none}}';
document.head.appendChild(css);
var box=document.createElement("div"); box.id="adv";
box.innerHTML='<div class="a-top"><button class="a-restart" id="a-reset">↺ Restart</button><div class="a-meter" id="a-meter"></div><button class="a-tbtn" id="a-music" aria-label="Music on or off">🎵</button><button class="a-tbtn" id="a-book" aria-label="Open the notebook">📒</button></div>'+
 '<div class="a-main"><div class="a-side"><div class="a-think" id="a-think"></div><button class="a-owl" id="a-owl" aria-label="Hear Hoot again">🦉</button></div>'+
 '<div class="a-mapwrap"><svg id="a-map" viewBox="0 0 1000 720" preserveAspectRatio="xMidYMid meet" aria-label="Sunny Meadow map"></svg>'+
 '<div class="a-cover" id="a-begin"><p class="a-title"><span>Letter</span> Adventure</p><div class="a-popwrap"><button class="a-begin" id="a-beginBtn" aria-label="Pop the balloon to start">🎈</button><span class="a-hand" aria-hidden="true">👆</span></div></div>'+
 '<div class="a-cover" id="a-pickBox" hidden><div class="a-pick" id="a-pick"></div></div>'+
 '<div class="a-cover" id="a-finale" hidden><div class="a-parade" id="a-parade"></div><div class="a-popwrap"><button class="a-begin" id="a-againBtn" aria-label="Play this land again">🎈</button><span class="a-hand" aria-hidden="true">👆</span></div></div>'+
 '</div></div>';
document.body.appendChild(box);
var note=document.createElement("div"); note.id="a-note"; note.hidden=true;
note.innerHTML='<div class="a-paper"><button class="a-close" id="a-closeBook" aria-label="Close the notebook">✕</button>'+
  '<h3>📒 Letters</h3><div class="a-letters" id="a-lts"></div><h3>Friends and stickers</h3><div class="a-stk" id="a-stks"></div></div>';
document.body.appendChild(note);
[].forEach.call(document.querySelectorAll(".screen"),function(s){ s.classList.remove("on"); });

/* ---------- saved map progress, one per player ---------- */
var KEY="lb-map-"+LB.player();
var P;
function fresh(){ return {char:null,at:0,done:{0:true},friends:[],stickers:[],told:[],fresh:0}; }
try{ P=JSON.parse(localStorage.getItem(KEY)||"null"); }catch(e){}
if(!P||!P.done) P=fresh();
if(!P.told) P.told=LB.knownCaps();
if(!P.stickers) P.stickers=[];
if(!P.book) P.book=[];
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
var talking=false, curDone=null;
function stopOwl(){ owlToken++; talking=false; curDone=null; if(cur){ try{ cur.onended=null; cur.stop(0); }catch(e){} cur=null; } $("a-owl").classList.remove("talk"); }
var lastKeys=[];
function hoot(keys,done){
  stopOwl(); LB.hush(); LB.duck(true);
  var my=++owlToken, i=0, ac=LB.getAC();
  lastKeys=keys; talking=true; curDone=done||null;
  $("a-owl").classList.add("talk");
  function next(){
    if(my!==owlToken) return;
    if(i>=keys.length){ talking=false; curDone=null; LB.duck(false); $("a-owl").classList.remove("talk"); if(done) done(); return; }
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
        if(t<dur+0.05) requestAnimationFrame(tick); else { spans.forEach(function(s){ s.className="w said"; }); setTimeout(next,350); }
      })();
    });
  }
  next();
}
$("a-owl").addEventListener("click",function(){
  LB.getAC();
  if(talking){                                   /* tapping Hoot while he talks skips to the end */
    var d=curDone; stopOwl();
    [].forEach.call($("a-think").querySelectorAll(".w"),function(s){ s.className="w said"; });
    if(d) d(); return;
  }
  if(lastKeys.length) hoot(lastKeys);
});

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
  el("path",{transform:"translate(-60,0)",d:"M430 250 q60 -55 140 -20 q70 30 30 75 q-50 45 -140 25 q-80 -25 -30 -80z",fill:"#5fb8ef",stroke:"#8fd3ff","stroke-width":8},svg);
  el("text",{x:445,y:285,"font-size":34,"text-anchor":"middle"},svg).textContent="🦆";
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
    if(nearPath(x,y,48)||(x>340&&x<590&&y>190&&y<320)) continue;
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
function blocked(j){ return (j===8&&P.done[9])||(j===9&&P.done[8]); }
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
      else if(s.k==="feed"&&s.fr){ el("circle",{r:28,fill:done?"#ffc93c":"#fff",stroke:"#8a5a32","stroke-width":3},g);
        el("text",{x:0,y:10,"font-size":done?24:30,"text-anchor":"middle"},g).textContent=done?"✓":FRIENDS[s.fr].e; }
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
  var fl=el("g",{id:"a-friends"},layer);
  P.friends.forEach(function(f){
    var fg=el("g",{},fl);
    el("ellipse",{cx:0,cy:4,rx:12,ry:4,fill:"rgba(0,0,0,.2)"},fg);
    el("text",{x:0,y:0,"font-size":30,"text-anchor":"middle"},fg).textContent=f;
  });
  var av=el("g",{id:"a-avatar"},layer);
  el("ellipse",{cx:0,cy:6,rx:22,ry:7,fill:"rgba(0,0,0,.25)"},av);
  var body=el("g",{},av);
  el("text",{x:0,y:0,"font-size":56,"text-anchor":"middle"},body).textContent=P.char||"🦄";
  if(!window.matchMedia||!matchMedia("(prefers-reduced-motion: reduce)").matches)
    el("animateTransform",{attributeName:"transform",type:"translate",values:"0 0;0 -5;0 0",dur:"1.6s",repeatCount:"indefinite"},body);
  place(me.x,me.y,backPath(P.at));
  drawTop();
}
function drawTop(){
  $("a-book").classList.toggle("new",!!P.fresh);
  $("a-music").classList.toggle("off",!LB.isMusicOn());
  return drawMeter();
}
function drawMeter(){
  var m=$("a-meter"); m.textContent="";
  var k=known();
  for(var i=0;i<NEED;i++){ var x=document.createElement("i"); if(i<k.length){ x.className="on"; x.textContent=k[i].toUpperCase(); } m.appendChild(x); }
}

/* where the character stands, and the trail of friends walking behind */
function before(i){ var b=-1; STOPS.forEach(function(s,j){ if(s.n.indexOf(i)>=0&&P.done[j]&&b<0) b=j; }); return b; }
function backPath(i){ var pts=[[STOPS[i].x,STOPS[i].y]], k=i; for(var n=0;n<5;n++){ k=before(k); if(k<0) break; pts.push([STOPS[k].x,STOPS[k].y]); } return pts; }
function along(pts,d){
  for(var i=0;i<pts.length-1;i++){
    var dx=pts[i+1][0]-pts[i][0], dy=pts[i+1][1]-pts[i][1], L=Math.sqrt(dx*dx+dy*dy);
    if(d<=L&&L>0) return [pts[i][0]+dx*d/L,pts[i][1]+dy*d/L];
    d-=L;
  }
  return pts[pts.length-1];
}
function place(x,y,trail){
  $("a-avatar").setAttribute("transform","translate("+x.toFixed(1)+","+(y-8).toFixed(1)+")");
  var path=[[x,y]].concat(trail);
  [].forEach.call($("a-friends").children,function(g,k){
    var p=along(path,42*(k+1));
    g.setAttribute("transform","translate("+p[0].toFixed(1)+","+(p[1]-4).toFixed(1)+")");
  });
}

/* ---------- moving and playing ---------- */
var busy=false;
function walk(to,done){
  var a=STOPS[P.at], b=STOPS[to], t0=Date.now(), dur=a===b?1:900, trail=backPath(P.at);
  (function step(){
    var t=Math.min(1,(Date.now()-t0)/dur), hop=Math.abs(Math.sin(t*Math.PI*3))*10;
    place(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t-hop,trail);
    if(t<1) requestAnimationFrame(step); else { P.at=to; save(); done(); }
  })();
}
function play(kind,i,after,friend){   /* Hoot introduces the stop, then the mini-game opens full screen */
  var intro=friend?"m_"+friend.id:{three:"i_three",drift:"i_drift",rise:"i_rise",feed:"i_feed",big:"big"}[kind];
  busy=true;
  hoot([intro],function(){
    stopOwl(); $("adv").hidden=true; LB.music("game");
    LB.startStop(kind,function(ok){
      $("adv").hidden=false; busy=false; LB.music("meadow");
      if(!ok){ drawStops(); hoot(["back"]); return; }
      after();
    },friend?{friend:friend}:null);
  });
}
function foodFor(fr){                   /* a food whose letter she has met, if there is one */
  var ok=fr.foods.filter(function(f){ return LB.met(f[0].charAt(0)); });
  var list=ok.length?ok:fr.foods;
  return list[Math.floor(Math.random()*list.length)];
}
/* something new flies across the screen into the notebook, and the notebook blinks */
function flyToBook(html,from){
  var f=document.createElement("div"); f.className="a-fly"; f.innerHTML=html; document.body.appendChild(f);
  var W0=window.innerWidth, H0=window.innerHeight, r=f.getBoundingClientRect();
  var sx=from?from[0]-r.width/2:W0/2-r.width/2, sy=from?from[1]-r.height/2:H0/2-r.height/2;
  f.style.left=sx+"px"; f.style.top=sy+"px"; f.style.transform="scale(.3)";
  setTimeout(function(){ f.style.transition="transform .45s cubic-bezier(.3,1.6,.5,1)"; f.style.transform="scale(1.2)"; },30);
  setTimeout(function(){
    var b=$("a-book").getBoundingClientRect();
    f.style.transition="";
    f.style.transform="translate("+(b.left+b.width/2-sx-r.width/2)+"px,"+(b.top+b.height/2-sy-r.height/2)+"px) scale(.15)";
    f.style.opacity=".4";
  },1400);
  setTimeout(function(){ if(f.parentNode) f.parentNode.removeChild(f); P.fresh=1; save(); drawTop(); LB.pop(); },2350);
}
function newLetters(){                  /* letters mastered since last time, each one fills a notebook page */
  var k=known(), add=k.filter(function(l){ return P.told.indexOf(l)<0; });
  P.told=P.told.concat(add); save();
  add.slice(0,2).forEach(function(l,n){
    var w=LB.word(l);
    setTimeout(function(){ flyToBook(l.toUpperCase()+l+"<small>"+w[1]+"</small>"); },n*2600);
  });
  var keys=add.slice(0,2).map(function(l){ return "k_"+l; });
  if(keys.length) keys.push("book");
  return keys;
}
function tapStop(i){
  LB.getAC();
  if(busy||talking) return;          /* the map waits while Hoot is talking */
  var s=STOPS[i];
  if(P.done[i]) return;
  if(nextStops().indexOf(i)<0){ hoot(["tap"]); return; }
  busy=true;
  walk(i,function(){
    busy=false;
    if(s.k==="chest"){            /* a present: a sticker pops out and flies into the notebook */
      var left=STICKERS.filter(function(x){ return P.stickers.indexOf(x)<0; }), st=left[Math.floor(Math.random()*left.length)]||"⭐";
      P.done[i]=true; P.stickers.push(st); save(); drawStops();
      var r=$("a-map").getBoundingClientRect(), sc=Math.min(r.width/1000,r.height/720), ox=r.left+(r.width-1000*sc)/2, oy=r.top+(r.height-720*sc)/2;
      flyToBook(st,[ox+s.x*sc,oy+s.y*sc]); hoot(["chest"]); return;
    }
    if(s.k==="feed"&&s.fr){       /* a friend asks for help; afterwards they come along */
      var fr=FRIENDS[s.fr], food=foodFor(fr);
      play("feed",i,function(){
        P.done[i]=true; P.friends.push(fr.e); save(); drawStops();
        hoot(["j_"+fr.id].concat(newLetters()));
      },{id:fr.id,e:fr.e,name:fr.name,food:food});
      return;
    }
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
function popThen(btn,after){            /* the balloon pops, then the adventure carries on */
  btn.classList.add("popped"); LB.pop();
  setTimeout(function(){ btn.classList.remove("popped"); after(); },380);
}
function restartLand(){
  var keep={char:P.char,told:P.told}; P=fresh(); P.char=keep.char; P.told=keep.told; save();
}
$("a-againBtn").addEventListener("click",function(){
  var btn=this; LB.getAC();
  popThen(btn,function(){ restartLand(); $("a-finale").hidden=true; drawStops(); hoot(["welcome","tap"]); });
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
$("a-beginBtn").addEventListener("click",function(){   /* popping the balloon also switches on the sound */
  var btn=this; LB.getAC();
  popThen(btn,function(){
    $("a-begin").hidden=true; LB.music("meadow");
    if(!P.char){ $("a-pickBox").hidden=false; hoot(["hello","choose"]); }
    else hoot(["hello","welcomeback"]);
  });
});
function openBook(){
  LB.getAC(); P.fresh=0; save(); drawTop();
  var k=known(), lt=$("a-lts"); lt.textContent="";
  "abcdefghijklmnopqrstuvwxyz".split("").forEach(function(l){
    var d=document.createElement("button"), on=k.indexOf(l)>=0;
    d.className="a-lt"+(on?" on":"");
    d.innerHTML=l.toUpperCase()+l+(on?"<small>"+LB.word(l)[1]+"</small>":"");
    d.addEventListener("click",function(){ if(on) LB.sayLetter(l); });
    lt.appendChild(d);
  });
  var st=$("a-stks"); st.textContent="";
  P.friends.concat(P.stickers).forEach(function(x){ var s=document.createElement("span"); s.textContent=x; st.appendChild(s); });
  $("a-note").hidden=false;
}
$("a-book").addEventListener("click",function(){ if(!talking) openBook(); });
$("a-closeBook").addEventListener("click",function(){ $("a-note").hidden=true; LB.hush(); });
$("a-music").addEventListener("click",function(){ LB.getAC(); LB.musicOn(!LB.isMusicOn()); if(LB.isMusicOn()) LB.music("meadow"); drawTop(); });
var resetArmed=false, resetTimer=null;
$("a-reset").addEventListener("click",function(){       /* two taps, so a stray tap does not erase the map */
  var btn=this; LB.getAC();
  if(!resetArmed){ resetArmed=true; btn.textContent="Tap again to restart"; clearTimeout(resetTimer);
    resetTimer=setTimeout(function(){ resetArmed=false; btn.textContent="↺ Restart"; },4000); return; }
  resetArmed=false; btn.textContent="↺ Restart"; busy=false;
  restartLand(); $("a-finale").hidden=true; drawStops(); hoot(["restart","tap"]);
});
drawLand();
})();
