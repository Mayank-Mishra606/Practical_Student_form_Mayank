let count = 0;
const display = document.getElementById("count");

function updateCounter(){
    display.innerText = count;
    display.style.transform = "scale(1.2)";

    setTimeout(()=>{
        display.style.transform = "scale(1)";
    },200);
}

function increment(){
    if(count < 100){
        count++;
        updateCounter();
    }else{
        alert("Maximum Limit Reached!");
    }
}

function decrement(){
    if(count > -100){
        count--;
        updateCounter();
    }else{
        alert("Minimum Limit Reached!");
    }
}

function plusFive(){
    count += 5;
    updateCounter();
}

function minusFive(){
    count -= 5;
    updateCounter();
}

function resetCounter(){
    count = 0;
    updateCounter();
}

