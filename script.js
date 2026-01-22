function check() {
  const pass = document.getElementById("password").value;

  if (pass === "الجيار عمك") {
    document.getElementById("loginBox").classList.add("hidden");
    document.getElementById("loveBox").classList.remove("hidden");
  } else {
    document.getElementById("error").innerText = "Wrong💔";
  }
}