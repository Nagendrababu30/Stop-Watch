let milliSec = 0;
let sec = 0;
let min = 0;
let hr = 0;
let refelem = document.getElementById("ref");
let interval = null;
let isTimerStarted = false;

function start() {
    if(isTimerStarted == true) {
        return;
    }
    isTimerStarted = true;

    interval = setInterval(timer, 100);
    function timer() {
        milliSec+=100;
        if(milliSec >= 1000) {
            sec++;
            milliSec = 0;
        }

        if(sec >= 60) {
            min++;
            sec = 0;
        }

        if(min == 60) {
            hr++;
            min = 0
        }

        let secZero = sec<10?"0":"";
        let hrZero = hr<10?"0":"";
        let minZero =min<10?"0":"";  
        let nxttimer = `${hrZero}${hr} : ${minZero}${min} : ${secZero}${sec} : ${milliSec}`;
        console.log(nxttimer);
        refelem.innerText = nxttimer;
    }
}

function stop() {
    clearInterval(interval);
    isTimerStarted = false;
}

function reset() {
    clearInterval(interval);
    milliSec = 0;
    sec = 0;
    min = 0;
    hr = 0;
    refelem.innerText = `00 : 00 : 00 : 000`;
    isTimerStarted = false;
}