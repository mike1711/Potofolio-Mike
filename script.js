 const contactBtn = document.getElementById("contact");
  const contactPanel = document.getElementById("Contact-panel");
  const overlay = document.getElementById("overlay");
  const closeBtn = document.getElementById("Close");

//   onclik (nambah class)
  contactBtn.onclick = () => {
    contactPanel.classList.add("active");
    overlay.classList.add("active");
  };

  // remove class
  closeBtn.onclick = () => {
    contactPanel.classList.remove("active");
    overlay.classList.remove("active");
  };