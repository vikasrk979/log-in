function showData() {
  let name = document.getElementById("name").value;
  let branch = document.getElementById("branch").value;
  let year = document.getElementById("year").value;
  let gmail = document.getElementById("gmail").value;
  let password = document.getElementById("password").value;

  document.getElementById("output").innerHTML =
    "Name: " + name + "<br>" +
    "Branch: " + branch + "<br>" +
    "Year of Passout: " + year + "<br>" +
    "Gmail: " + gmail + "<br>" +
    "Password: " + password;
}
