const score = 50;
if(score > 100 || score < 0 || typeof score !== "number"){
    console.log("Number is not valid");
    return 0;
}

if(score >= 80){
    console.log("A");
}else if(score < 80 && score >= 70){
    console.log("B");
}else if(score < 70 && score >= 60){
    console.log("C");
}else if(score < 60 && score >= 50){
    console.log("D");
}else{
    console.log("F");
}

return 0;