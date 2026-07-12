// Khởi tạo mảng lưu trữ số nguyên
let numberArray = [];

// Khởi tạo mảng riêng cho câu 9
let floatArray = [];

// Hàm thêm số vào mảng chính
function addNumber() {
    let numInput = document.getElementById("inputNum").value;
    if (numInput === "") {
        alert("Vui lòng nhập một số!");
        return;
    }
    numberArray.push(Number(numInput));
    document.getElementById("arrayDisplay").innerHTML = "👉 " + numberArray.join(", ");
    document.getElementById("inputNum").value = ""; 
}

// 1. Tổng số dương
function sumPositive() {
    let sum = 0;
    for (let i = 0; i < numberArray.length; i++) {
        if (numberArray[i] > 0) {
            sum += numberArray[i];
        }
    }
    document.getElementById("result1").innerHTML = "👉 Tổng các số dương: " + sum;
}

// 2. Đếm số dương
function countPositive() {
    let count = 0;
    for (let i = 0; i < numberArray.length; i++) {
        if (numberArray[i] > 0) {
            count++;
        }
    }
    document.getElementById("result2").innerHTML = "👉 Số lượng số dương: " + count;
}

// 3. Tìm số nhỏ nhất
function findMin() {
    if (numberArray.length === 0) return;
    let min = numberArray[0];
    for (let i = 1; i < numberArray.length; i++) {
        if (numberArray[i] < min) {
            min = numberArray[i];
        }
    }
    document.getElementById("result3").innerHTML = "👉 Số nhỏ nhất: " + min;
}

// 4. Tìm số dương nhỏ nhất
function findMinPositive() {
    let positiveArray = [];
    
    for (let i = 0; i < numberArray.length; i++) {
        if (numberArray[i] > 0) {
            positiveArray.push(numberArray[i]);
        }
    }
    
    if (positiveArray.length === 0) {
        document.getElementById("result4").innerHTML = "👉 Không có số dương trong mảng";
    } else {
        let minPositive = positiveArray[0];
        for (let i = 1; i < positiveArray.length; i++) {
            if (positiveArray[i] < minPositive) {
                minPositive = positiveArray[i];
            }
        }
        document.getElementById("result4").innerHTML = "👉 Số dương nhỏ nhất: " + minPositive;
    }
}

// 5. Tìm số chẵn cuối cùng
function findLastEven() {
    let lastEven = -1; 
    
    for (let i = 0; i < numberArray.length; i++) {
        if (numberArray[i] % 2 === 0) {
            lastEven = numberArray[i];
        }
    }
    
    document.getElementById("result5").innerHTML = "👉 Số chẵn cuối cùng: " + lastEven;
}

// 6. Đổi chỗ 
function swapPositions() {
    let viTri1 = parseInt(document.getElementById("index1").value);
    let viTri2 = parseInt(document.getElementById("index2").value);
    
    if (viTri1 >= 0 && viTri1 < numberArray.length && viTri2 >= 0 && viTri2 < numberArray.length) {
        let temp = numberArray[viTri1];
        numberArray[viTri1] = numberArray[viTri2];
        numberArray[viTri2] = temp;
        
        document.getElementById("arrayDisplay").innerHTML = "👉 " + numberArray.join(", ");
        document.getElementById("result6").innerHTML = "👉 Mảng sau khi đổi chỗ: " + numberArray.join(", ");
    } else {
        document.getElementById("result6").innerHTML = "👉 Vị trí không hợp lệ!";
    }
}

// 7. Sắp xếp tăng dần
function sortAscending() {
    let arrCopy = [...numberArray];
    for (let i = 0; i < arrCopy.length - 1; i++) {
        for (let j = 0; j < arrCopy.length - 1 - i; j++) {
            if (arrCopy[j] > arrCopy[j + 1]) {
                let temp = arrCopy[j];
                arrCopy[j] = arrCopy[j + 1];
                arrCopy[j + 1] = temp;
            }
        }
    }
    document.getElementById("result7").innerHTML = "👉 Mảng sau khi sắp xếp: " + arrCopy.join(", ");
}

// 8. Tìm số nguyên tố đầu tiên
function checkPrime(n) {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

function findFirstPrime() {
    let firstPrime = -1;
    for (let i = 0; i < numberArray.length; i++) {
        if (checkPrime(numberArray[i])) {
            firstPrime = numberArray[i];
            break;
        }
    }
    document.getElementById("result8").innerHTML = "👉 Số nguyên tố đầu tiên: " + firstPrime;
}

// 9. Đếm số nguyên (từ mảng số thực)
function addFloat() {
    let numFloat = document.getElementById("inputFloat").value;
    if (numFloat === "") return;
    floatArray.push(Number(numFloat));
    document.getElementById("floatArrayDisplay").innerHTML = "Mảng số thực: [" + floatArray.join(", ") + "]";
    document.getElementById("inputFloat").value = "";
}

function countIntegers() {
    let count = 0;
    for (let i = 0; i < floatArray.length; i++) {
        if (Number.isInteger(floatArray[i])) {
            count++;
        }
    }
    document.getElementById("result9").innerHTML = "👉 Số lượng số nguyên: " + count;
}

// 10. So sánh số lượng âm dương
function comparePosNeg() {
    let posCount = 0;
    let negCount = 0;
    for (let i = 0; i < numberArray.length; i++) {
        if (numberArray[i] > 0) posCount++;
        else if (numberArray[i] < 0) negCount++;
    }
    
    let resultText = "";
    if (posCount > negCount) {
        resultText = "Số dương > Số âm";
    } else if (posCount < negCount) {
        resultText = "Số âm > Số dương";
    } else {
        resultText = "Số dương = Số âm";
    }
    document.getElementById("result10").innerHTML = "👉 " + resultText;
}