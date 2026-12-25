function toGrade(score){
    if(score < 0 || score > 100 || typeof(score) !== "number"){
        return "Number is invalid";
    }
    if(score >= 80){
        return "A";
    }else if(score >= 70){
        return "B";
    }else if(score >= 60){
        return "C";
    }else if(score >= 50){
        return "D";
    }else return "F";
}

const result = toGrade(70);
console.log(result);