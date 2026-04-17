function fizzBuzz(start, end, skip){
    let array = [];
    const str = String(skip);
    for(let i = start; i <= end; i++){
        if(!String(i).includes(str)){
            array.push(i);
        }
    }
    return array;
}

// DON'T EDIT THE LINE BELOW THIS COMMENT
module.exports = fizzBuzz;