const USERNAME = "admin";
const PASSWORD = "12345";

let attempts = 0;
let isLogin = false;

while (attempts < 3) {
    let inputUser = prompt("Nhập tài khoản:");
    let inputPass = prompt("Nhập mật khẩu:");

    if (inputUser !== USERNAME) {
        alert("Sai Tài khoản");
    } else if (inputPass !== PASSWORD) {
        alert("Sai Mật khẩu");
    } else {
        isLogin = true;
        break;
    }

    attempts++;
}

if (!isLogin) {
    alert("Tài khoản đã bị khóa");
} else {
    alert("Đăng nhập thành công!");

    let choice;

    do {
        choice = Number(prompt(`
===== MENU =====
1. Phân loại mã số sách
2. Thiết kế sơ đồ kho
3. Dự toán phí bảo trì
4. Tìm mã số sách may mắn
5. Thoát
Nhập lựa chọn:
`));

        switch (choice) {
            case 1:
                classifyBooks();
                break;
            case 2:
                designWarehouse();
                break;
            case 3:
                maintenanceCost();
                break;
            case 4:
                luckyBooks();
                break;
            case 5:
                alert("Hệ thống đang đăng xuất...");
                break;
            default:
                alert("Lựa chọn không hợp lệ!");
        }

    } while (choice !== 5);
}

function classifyBooks() {
    let total = 0;
    let evenCount = 0;
    let oddCount = 0;

    while (true) {
        let num = Number(prompt("Nhập mã sách (0 để dừng):"));

        if (num === 0) break;

        total++;

        if (num % 2 === 0) {
            evenCount++;
        } else {
            oddCount++;
        }
    }

    alert(`
Tổng mã sách: ${total}
Sách khoa học (chẵn): ${evenCount}
Sách nghệ thuật (lẻ): ${oddCount}
`);
}

function designWarehouse() {
    let rows = Number(prompt("Nhập số Hàng:"));
    let cols = Number(prompt("Nhập số Cột:"));

    let result = "";

    for (let i = 1; i <= rows; i++) {
        for (let j = 1; j <= cols; j++) {
            if (i === j) {
                result += `[${i}-${j}] (Kệ ưu tiên)   `;
            } else {
                result += `[${i}-${j}]   `;
            }
        }
        result += "\n";
    }

    console.log(result);
    alert("Sơ đồ kho đã in ra Console!");
}

function maintenanceCost() {
    let quantity = Number(prompt("Nhập số lượng sách:"));
    let price = Number(prompt("Nhập phí bảo trì 1 cuốn:"));
    let years = Number(prompt("Nhập số năm dự toán:"));

    let currentPrice = price;
    let output = "Năm | Phí / cuốn | Tổng phí\n";

    for (let i = 1; i <= years; i++) {
        let total = currentPrice * quantity;
        output += `${i} | ${currentPrice.toFixed(0)} | ${total.toFixed(0)}\n`;

        currentPrice *= 1.1; 
    }

    console.log(output);
    alert("Bảng dự toán đã in ra Console!");
}

function luckyBooks() {
    let N = Number(prompt("Nhập N:"));
    let count = 0;
    let list = "";

    for (let i = 1; i <= N; i++) {
        if (i % 3 === 0 && i % 5 !== 0) {
            list += i + " ";
            count++;
        }
    }

    alert(`
Danh sách mã may mắn:
${list}

Tổng cộng: ${count}
`);
}
