


let clock=setInterval(clocktiming,1000)
function clocktiming(){
let timeobj=new Date();
let timeshow= timeobj.toLocaleTimeString();
document.getElementById('showclock').innerHTML=timeshow; 
}
let dateobj=new Date();
let month=dateobj.getUTCMonth()+1;
let day=dateobj.getUTCDay();
let year=dateobj.getUTCFullYear();
document.write(day +"-"+ month + "-" + year);
