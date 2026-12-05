class calculator {
     calculateAge(birthYear){
    const currentYear = new Date().getFullYear();
    return currentYear - birthYear;
}
    add(x,y){
        return x + y;
    }
}