(function(){
const KEY='gt88_shared_points_v1';
function read(){try{return JSON.parse(localStorage.getItem(KEY))||{points:0,history:[]}}catch(e){return {points:0,history:[]}}}
function write(v){localStorage.setItem(KEY,JSON.stringify(v))}
window.GT88={
 getPoints(){return read().points||0},
 getHistory(){return read().history||[]},
 addPoints(n,label){let d=read();d.points=Math.max(0,(d.points||0)+n);d.history.unshift({label,points:n,at:new Date().toISOString()});d.history=d.history.slice(0,100);write(d)},
 setPoints(n,label){let d=read();let delta=n-(d.points||0);d.points=Math.max(0,n);d.history.unshift({label:label||'অ্যাডমিন পরিবর্তন',points:delta,at:new Date().toISOString()});d.history=d.history.slice(0,100);write(d)}
};
})();