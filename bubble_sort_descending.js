// Bubble sort [Decending order]
/*
Algorithm: 

Start.
1. Let n be the length of the array.
2. Repeat the following steps for i = 0 to n - 2: [index starts from 0]
3. Set a flag swapped = false.
4. For j = 0 to n - 2 - i:
5. If A[j] < A[j + 1]:
6. Swap A[j] and A[j + 1].
7. Set swapped = true.
8. If swapped == false:
9. Break the loop (array is already sorted).
10. End.
11. Return the sorted array.
*/

function bubblesort (arr){
    let n = arr.length;
    for (let i =0; i<n-1;i++){
        let swapped = false;
        for(let j=0; j<n-i-1;j++){
            if (arr[j]<arr[j+1]){
                //swap elements
                let temp = arr[j];
                arr[j] = arr[j+1];
                arr[j+1] = temp
                swapped = true;
            }
        }
        // if noswaps happened array is already sorted
        if (!swapped) break;
    }
    return arr
}

let numbers = [5,1,7,2,4,8,10]
console.log (bubblesort(numbers));