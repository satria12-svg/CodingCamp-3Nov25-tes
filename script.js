// Display welcome message when the page loads
function welcomeMessage() {
  let name = prompt("Masukkan nama kamu:");
  if (name != null && name.trim() !== "") {
    document.getElementById("welcome-speech").innerHTML =
      "Hi " + name + ", Welcome To My Website!";
  }
}

// Validate message form
function validateForm() {
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("messageText").value.trim();

  if (name === "" || email === "" || message === "") {
    alert("Harap isi semua kolom sebelum mengirim pesan!");
    return false;
  }

  alert("Terima kasih, pesan kamu sudah terkirim!");
  return true;
}
