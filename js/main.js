let studentArray = [];

function saveToLocalStorage() {
    localStorage.setItem("studentList", JSON.stringify(studentArray));
}

const savedData = localStorage.getItem("studentList");
if (savedData) {
    studentArray = JSON.parse(savedData);
}
updateTable();

function add(){
    let a = document.getElementById("maSV").value;
    let b = document.getElementById("hoTen").value;
    let c = document.getElementById("maNha").value;
    let d = document.getElementById("maPhong").value;
    let e = document.getElementById("anh").value;

    let student = new Students(a, b, c, d, e);

    studentArray.push(student);
    saveToLocalStorage();
    updateTable();

    document.getElementById("maSV").value = "";
    document.getElementById("hoTen").value = "";
    document.getElementById("maNha").value = "";
    document.getElementById("maPhong").value = "";
    document.getElementById("anh").value = "";
}

function updateTable(){
    let studentTable = document.getElementById("dataTable");
    studentTable.innerHTML = "";

    studentArray.forEach(st => {
        let row = document.createElement("tr");
        row.innerHTML = `
            <td>${st._id}</td>
            <td>${st._name}</td>
            <td>${st._home}</td>
            <td>${st._room}</td>
            <td>
                <img src="${st._picture}" alt="" style="width:100px;height:100px;">
            </td>
            <td>
                <button onclick="deleteTable('${st._id}')">DELETE</button>
                <button onclick="editTable('${st._id}')">EDIT</button>
            </td>
        `;
        studentTable.appendChild(row);
    });
}

function deleteTable(id) {
    let index = studentArray.findIndex(st => st._id === id);
    if (index > -1) {
        studentArray.splice(index, 1);
        saveToLocalStorage();
        updateTable();
    }
}

function editTable(id) {
    let index = studentArray.findIndex(st => st._id === id);
    if (index === -1) {
        alert("Không tìm thấy sinh viên với ID: " + id);
        return;
    }
    let student = studentArray[index];
    let newName = prompt("Nhập tên mới:", student._name);
    if (newName === null) return;
    let newHome = prompt("Nhập tòa nhà mới:", student._home);
    if (newHome === null) return;
    let newRoom = prompt("Nhập phòng mới:", student._room);
    if (newRoom === null) return;
    let newPicture = prompt("Nhập link ảnh mới:", student._picture);
    if (newPicture === null) return;

    studentArray[index] = {
        _id: student._id,
        _name: newName,
        _home: newHome,
        _room: newRoom,
        _picture: newPicture
    };
    saveToLocalStorage();
    updateTable();
    alert("Đã cập nhật thông tin sinh viên thành công!");
}

