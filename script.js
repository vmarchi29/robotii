let reset= document.getElementById("reset");
let submit= document.getElementById("submit");
let input1= document.getElementById("input1");
let input2= document.getElementById("input2");
let text="";

const textgenerator = () => {
    let generatetext ="";
    for( let i=0;i<3;i++){
        generatetext += String.fromCharCode(randomNumber(65,90));
        generatetext += String.fromCharCode(randomNumber(97,122));
        generatetext += String.fromCharCode(randomNumber(48,57));
    }
    return generatetext;
}

const randomNumber = (min,max) => Math.floor(Math.random()*(max-min+1)+min);
function drawstring(text){
    let txt= input1.getContext("2d");
    txt.clearRect(0, 0, input1.width, input1.height);
    const textcolor = ["rgb(0, 0, 0)","rgb(130,130,130)"];
    const letterspace = 150 / text.length;
    for(let i=0;i<text.length;i++){
        const xinitialspace = 25;
        txt.font = "20px Roboto Mono";
        txt.fillStyle = textcolor[randomNumber(0,1)];
        txt.fillText(
            text[i],
            xinitialspace + i * letterspace,
            randomNumber(25,40),100
        );
    }
}

const triggerfunction = () =>{
    input2.value ="";
    text=textgenerator();
    console.log(text);
    text=[...text].sort(()=>Math.random()-0.5).join("");
    drawstring(text);
}

reset.addEventListener("click",triggerfunction);
window.onload = () => triggerfunction();
submit.addEventListener("click", ()=>{
    if(input2.value===text){
        alert("success")
    }else{
        alert("incorrect");
        triggerfunction();
    }
})