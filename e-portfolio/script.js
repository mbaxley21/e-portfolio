function openTab(tabId, clickedBtn) {
  var tabs = document.getElementsByClassName("tab-content");
  for (var i = 0; i < tabs.length; i++) {
    tabs[i].style.display = "none";
  }

  var buttons = document.getElementsByClassName("nav-btn");
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");
  }

  document.getElementById(tabId).style.display = "block";
  clickedBtn.classList.add("active");
}
