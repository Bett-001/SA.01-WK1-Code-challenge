function grade() {
    let mark = prompt("input mark");
    mark = Number(mark);


    if (mark > 79 && mark <= 100) {
        return "A";
    } else if (mark > 60) {
       return "B";
    } else if (mark > 49) {
       return "C";
    } else if (mark > 40) {
      return  "D";
    } else if (mark > 0) {
      return "E";
    }
    else {return "invalid input"};
}
    alert(grade());

