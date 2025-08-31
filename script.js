function askPassword() {
  let pass = prompt("من فضلك ادخل كلمة السر ❤️");
  if (pass === "Love you") {
    window.location.href = "videos.html";
  } else {
    alert("كلمة السر غلط 😢");
  }
}
