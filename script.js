function checkAge() {
  let age = document.getElementById("ageInput").value;

  if (age >= 18) {
    document.getElementById("result").innerText = "You are an adult!🎉";
  }
  /*
  if (age < 18) {
    document.getElementById("result").innerText = "You are not an adult!🥺";
  }
  */
}

