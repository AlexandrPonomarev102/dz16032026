function userList() {
    $.ajax({
        url: 'http://localhost:8080/api/users',
        type: 'GET',
        dataType: 'json',
        success: function (users) {
            userListSuccess(users);
        },
        error: function (request, message, error) {
            handleException(request, message, error);
        }
    });
}

function userListSuccess(users) {
    $("#userTable tbody").remove();
    $.each(users, function (index, user) {
        userAddRow(user);
    });
}

function userAddRow(user) {
    if ($("#userTable tbody").length == 0) {
        $("#userTable").append("<tbody></tbody>");
    }
    $("#userTable tbody").append(userBuildTableRow(user));
}

function userBuildTableRow(user) {
    return "<tr data-id='" + user.id + "'>" +
        "<td>" + user.firstname + "</td>" +
        "<td>" + user.lastname + "</td>" +
        "<td><button class='btn btn-danger btn-sm' onclick='deleteUser(" + user.id + ")'>Delete</button></td>" +
        "<td><button class='btn btn-warning btn-sm' onclick='updateUser(" + user.id + ")'>Update</button></td>" +
        "</tr>";
}

function handleException(request, message, error) {
    let msg = "";
    msg += "Code: " + request.status + "\n";
    msg += "Text: " + request.statusText + "\n";
    if (request.responseJSON != null) {
        msg += "Message" + request.responseJSON.Message + "\n";
    }
    alert(msg);
}

function formClear() {
    $("#firstname").val("");
    $("#lastname").val("");
}

function updateClick() {
    const User = {};
    User.firstname = $("#firstname").val();
    User.lastname = $("#lastname").val();
    userAdd(User);
}

function userAdd(user) {
    $.ajax({
        url: "http://localhost:8080/api/users",
        type: 'POST',
        contentType: "application/json;charset=utf-8",
        data: JSON.stringify(user),
        success: function (user) {
            userAddSuccess(user);
        },
        error: function (request, message, error) {
            handleException(request, message, error);
        }
    });
}

function deleteAllClick() {
    $.ajax({
        url: 'http://localhost:8080/api/users',
        type: 'DELETE',
        success: function () {
            userDeleteSuccess();
        },
        error: function (request, message, error) {
            handleException(request, message, error);
        }
    });
}

function userDeleteSuccess() {
    $("#userTable tbody").remove();
}

function userAddSuccess(user) {
    userAddRow(user);
    formClear();
}

function deleteUser(id) {
    if (!confirm('Удалить пользователя?')) return;
    $.ajax({
        url: 'http://localhost:8080/api/users/' + id,
        type: 'DELETE',
        success: function () {
            $('tr[data-id="' + id + '"]').remove();
        },
        error: function (request, message, error) {
            handleException(request, message, error);
        }
    });
}
function updateUser(id) {
    const newFirst = prompt('Введите новое имя:', '');
    if (newFirst === null) return;
    const newLast = prompt('Введите новую фамилию:', '');
    if (newLast === null) return;

    const updatedUser = {
        firstname: newFirst,
        lastname: newLast
    };

    $.ajax({
        url: 'http://localhost:8080/api/users/' + id,
        type: 'PUT',
        contentType: "application/json;charset=utf-8",
        data: JSON.stringify(updatedUser),
        success: function (user) {
            $('tr[data-id="' + id + '"]').replaceWith(userBuildTableRow(user));
        },
        error: function (request, message, error) {
            handleException(request, message, error);
        }
    });
}

function changeAllLastnames() {
    const studentLastname = prompt('Введите фамилию ученика (например, Иванов):', '');
    if (studentLastname === null || studentLastname.trim() === '') return;

    $.ajax({
        url: 'http://localhost:8080/api/users/lastname?lastName=' + encodeURIComponent(studentLastname),
        type: 'PATCH',
        success: function () {
            userList();
        },
        error: function (request, message, error) {
            handleException(request, message, error);
        }
    });
}