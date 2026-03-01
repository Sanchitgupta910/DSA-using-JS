function revarray(arr){
    const n = arr.length;
    let revarr = [];
    for (let i = n-1; i>=0; i--){
        revarr.push(arr[i])
    }
    return revarr
}

let numbers = [5,1,7,2,4,8,10]
console.log (revarray(numbers));