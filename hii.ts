const arr: number[] = [10,20,30,40,50];

function reverseArr<T>(array: T[]): T[]{
    return array.reverse();
}

const newArr = reverseArr(arr);
console.log(newArr);