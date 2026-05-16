function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}

function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}

function createDefaultAdmin() {
    let users = getUsers();

    const adminExists = users.some(function(user) {
        return user.username === "admin";
    });

    if (!adminExists) {
        users.push({
            fullname: "Quản trị viên",
            username: "admin",
            email: "admin@phukienthucung.com",
            password: "admin123",
            role: "admin"
        });

        saveUsers(users);
    }
}

function registerAccount() {
    createDefaultAdmin();

    const fullname = document.getElementById("registerFullname").value.trim();
    const username = document.getElementById("registerUsername").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value.trim();

    if (fullname === "" || username === "" || email === "" || password === "") {
        alert("Vui lòng nhập đầy đủ thông tin đăng ký!");
        return;
    }

    let users = getUsers();

    const usernameExists = users.some(function(user) {
        return user.username === username;
    });

    if (usernameExists) {
        alert("Tên đăng nhập đã tồn tại!");
        return;
    }

    users.push({
        fullname: fullname,
        username: username,
        email: email,
        password: password,
        role: "user"
    });

    saveUsers(users);

    alert("Đăng ký thành công! Vui lòng đăng nhập.");
    window.location.href = "login.html";
}

function loginAccount() {
    createDefaultAdmin();

    const username = document.getElementById("loginUsername").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    if (username === "" || password === "") {
        alert("Vui lòng nhập tên đăng nhập và mật khẩu!");
        return;
    }

    const users = getUsers();

    const foundUser = users.find(function(user) {
        return user.username === username && user.password === password;
    });

    if (!foundUser) {
        alert("Sai tên đăng nhập hoặc mật khẩu!");
        return;
    }

    localStorage.setItem("currentUser", JSON.stringify(foundUser));

    alert("Đăng nhập thành công!");

    if (foundUser.role === "admin") {
        window.location.href = "admin.html";
    } else {
        window.location.href = "index.html";
    }
}

function getCurrentUser() {
    return JSON.parse(localStorage.getItem("currentUser"));
}

function logoutAccount() {
    localStorage.removeItem("currentUser");
    alert("Đã đăng xuất!");
    window.location.href = "login.html";
}

function checkAdminPage() {
    createDefaultAdmin();

    const currentUser = getCurrentUser();

    if (!currentUser) {
        alert("Bạn cần đăng nhập trước!");
        window.location.href = "login.html";
        return;
    }

    if (currentUser.role !== "admin") {
        alert("Bạn không có quyền truy cập trang admin!");
        window.location.href = "index.html";
        return;
    }

    const adminName = document.getElementById("adminName");

    if (adminName) {
        adminName.innerText = "Xin chào " + currentUser.fullname + "!";
    }
}

function showUsers() {
    const users = getUsers();
    const userList = document.getElementById("userList");

    if (!userList) {
        return;
    }

    if (users.length === 0) {
        userList.innerHTML = "<p>Chưa có tài khoản nào.</p>";
        return;
    }

    let html = `
        <table class="user-table">
            <tr>
                <th>Họ tên</th>
                <th>Tên đăng nhập</th>
                <th>Email</th>
                <th>Vai trò</th>
            </tr>
    `;

    users.forEach(function(user) {
        html += `
            <tr>
                <td>${user.fullname}</td>
                <td>${user.username}</td>
                <td>${user.email}</td>
                <td>${user.role}</td>
            </tr>
        `;
    });

    html += "</table>";

    userList.innerHTML = html;
}

createDefaultAdmin();