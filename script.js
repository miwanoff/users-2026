let users = ["Артем", "Ірина", "Сергій", "Борис", "Ольга", "Віктор"];

function check() {
  let user = prompt("Введіть ім'я користувача");

  if (users.includes(user)) {
    alert("Ви увійшли в систему");
  } else {
    alert("Невірне ім'я користувача");
  }
}

function add() {
  let user = prompt("Введіть ім'я користувача");
  users.push(user);
  alert("Користувач доданий в систему");
}

function show() {
  //alert(users);
  let str = "";
  for (let i = 0; i < users.length; i++) {
    str += users[i] + "\n";
  }
  alert(str);
}
