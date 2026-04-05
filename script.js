let users = ["Артем", "Ірина", "Сергій", "Борис", "Ольга", "Віктор"];

function check() {
  let user = prompt("Введіть ім'я користувача");

  if (users.includes(user)) {
    alert("Ви увійшли в систему");
  }
  else{
    alert("Невірне ім'я користувача");
  }
}
