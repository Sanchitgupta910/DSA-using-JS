// Selection sort [Descending order]
/*
Algorithm: 

Step 1: Start
Step 2: Take the input array A of size n
Step 3: Repeat the following steps for i from 0 to n - 2
Step 4: Assume the current index i contains the minimum element and set minIndex = i
Step 5: Compare this element with the remaining elements of the array
Step 6: For j from i + 1 to n - 1
Step 7: If A[j] is greater than A[minIndex], then update minIndex = j
Step 8: After the inner loop ends, check if minIndex is not equal to i
Step 9: If they are different, swap A[i] and A[minIndex]
Step 10: Move to the next position and repeat the process
Step 11: Continue until all elements are sorted
Step 12: End
Step 13: The array is now sorted in descending order
*/

function selectionsort(arr){
    let n= arr.length;
    for (let i = 0;i<n-1;i++){
        let minIdx =i;
        for (let j = i+1;j<n;j++){
            if (arr[j]>arr[minIdx]){
                minIdx=j;
            }
        }
        if ( minIdx !== i ){
            [arr[i], arr[minIdx]]=[arr[minIdx],arr[i]]
        }
    }
    return arr;
}

let numbers = [5,1,7,2,4,8,10]
console.log (selectionsort(numbers));