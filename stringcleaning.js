function strClean(arrOfStrs){
    const cleanedArray = [];
    for(let i = 0; i < arrOfStrs.length; i++){
        let str = arrOfStrs[i];
        let cleanedString = str.trim();
        cleanedString = cleanedString.replaceAll(" ", "_");
        cleanedString = cleanedString.replaceAll("0", "zero");
        cleanedString = cleanedString.replaceAll("1", "one");
        cleanedString = cleanedString.replace(/[2-9]/g, "")

        cleanedArray.push(cleanedString);
    }
    return cleanedArray;
}



// DO NOT EDIT THE LINE BELOW THIS
module.exports = strClean;