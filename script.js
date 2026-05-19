let clock=document.getElementById("clock");
for(let i=0;i<60;i++){
    if(i%5==0){
        let Majormark=document.createElement("div");
        let text=document.createElement("div");
        text.classList.add("number");
        if(i==0){
            text.innerHTML=60
        }else{
        text.innerHTML=i;
        }
        Majormark.classList.add("major");
        Majormark.style.transform=`translateX(-50%) rotate(${i*6}deg)`;
        text.style.transform=`translateX(-50%) rotate(${i*6}deg) translateY(-107px) rotate(-${i*6}deg)`; 
        clock.appendChild(Majormark);
        clock.appendChild(text);
    }else{
        let minormark=document.createElement("div");
        minormark.classList.add("minor");
        minormark.style.transform=`translateX(-50%) rotate(${i*6}deg)`;
        clock.appendChild(minormark);
    }
    
}
let centiseconds=0;
let seconds=0;
let minutes=0;
 let timer=document.querySelector(".timer");
 let c=document.querySelector(".centiseconds");
 let s=document.querySelector(".seconds");
 let m=document.querySelector(".minutes");
 let toggle=document.getElementById("toggle");
 let needle=document.querySelector(".needle");
 let reset=document.getElementById("reset");
 function format_time( value){
    if(value<10){
        return "0"+value;
    }else{
        return value
    }
 }
 let interval;
 let isRunning=false;
 toggle.addEventListener("click",function(){
    if(isRunning==false){
        isRunning=true;
        reset.disabled=true;
        reset.style.display="block";
        toggle.innerHTML="⏸";
        interval=setInterval(function(){
        centiseconds++;
        c.innerHTML=format_time(centiseconds);
        if(centiseconds==99){
        centiseconds=0;
        seconds++;
        s.innerHTML=format_time(seconds);
        if(seconds==59){
        seconds=0;
        minutes++;
        m.innerHTML=format_time(minutes);
      }
    }
   needle.style.transform=`translateX(-50%) rotate(${seconds*6}deg)`;
    },10)
    
}else{
        reset.disabled=false;
        isRunning=false;
        toggle.innerHTML="▶"
        c.innerHTML=format_time(centiseconds);
        s.innerHTML=format_time(seconds);
        m.innerHTML=format_time(minutes);
        clearInterval(interval);
}   
});
 reset.addEventListener("click",function(e){
    e.preventDefault();
    isRunning=false;
    toggle.innerHTML="▶";
    centiseconds=0;
    minutes=0;
    seconds=0;
    c.innerHTML=format_time(centiseconds);
    s.innerHTML=format_time(seconds);
    m.innerHTML=format_time(minutes);
    clearInterval(interval);
    needle.style.transform=`translateX(-50%) rotate(0deg)`;
    reset.style.display="none";
 })
