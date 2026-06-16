// Thêm sinh viên mới: Nhập thông tin sinh viên (tên, tuổi, lớp) vào một biểu mẫu và thêm vào danh sách.
// Hiển thị danh sách sinh viên: Thông tin sinh viên sẽ được hiển thị dưới dạng bảng.
// Xóa sinh viên: Mỗi dòng trong bảng có một nút xóa để xóa sinh viên khỏi danh sách.
// Sửa thông tin sinh viên: Khi bấm nút "Sửa", cho phép chỉnh sửa thông tin sinh viên.
// Tìm kiếm sinh viên: Tìm kiếm sinh viên theo tên.

let students = [
    {
        id:1,
        name: "pokemon",
        age:15,
        class: "1A",
    },
   
    {
        id:2,
        name: "pikachu",
        age:17,
        class: "2A",
    }

]
let editIndex = -1;
function renderStudents(data = students) {
    let html = "";

    data.forEach((student, index) => {
        html += `
            <tr>
                <td>${student.name}</td>
                <td>${student.age}</td>
                <td>${student.className}</td>
                <td>
                    <button class="edit-btn" onclick="editStudent(${index})">Sửa</button>
                    <button class="delete-btn" onclick="deleteStudent(${index})">Xóa</button>
                </td>
            </tr>
        `;
    });

    document.getElementById("studentList").innerHTML = html;
    }

function addStudent() {
    let name = document.getElementById("name").value.trim();
    let age = document.getElementById("age").value;
    let className = document.getElementById("class").value.trim();

    if (name === "" || age === "" || className === "") {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }

    if (editIndex === -1) {
        students.push({
            name,
            age,
            className
        });
    } else {
        students[editIndex] = {
            name,
            age,
            className
        };

        editIndex = -1;
    }

    clearForm();
    renderStudents();
}
    function deleteStudent(index) {
    if (confirm("Bạn có chắc muốn xóa?")) {
        students.splice(index, 1);
        renderStudents();
    }
}

renderStudents();
