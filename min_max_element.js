function minmax(arr){
    let n = arr.length;
    let min_element = arr[0];
    let max_element = arr[0];
    for (let i=1; i<n;i++){
        if (min_element > arr[i]){
            min_element = arr[i]
        }
        if (max_element < arr[i]){
            max_element = arr[i]
        }
    }
    return {max_element, min_element}
}

const numbers= [2,6,1,6,3,4,9,22]
console.log(minmax(numbers))