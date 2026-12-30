console.log("hello world")

// Navigate between pages
function showPage(pageId) {

  let pages = document.querySelectorAll(".page");

  pages.forEach(function(page) {
    page.classList.remove("active");
  });

  document.getElementById(pageId).classList.add("active");
   let navButtons = document.querySelectorAll(".main-nav button");

  navButtons.forEach(function(button) {
    button.classList.remove("active");

    if (button.getAttribute("onclick") === "showPage('" + pageId + "')") {
      button.classList.add("active");
    }
  });
}
// Open an account section
function openAccountSection(sectionId) {

    let panels = document.querySelectorAll(".account-panel");

    panels.forEach(function(panel) {
        panel.style.display = "none";
    });

    document.getElementById("accountMenu").style.display = "none";

    document.getElementById(sectionId).style.display = "block";
}


// Return to account menu
function backToAccount() {

    let panels = document.querySelectorAll(".account-panel");

    panels.forEach(function(panel) {
        panel.style.display = "none";
    });

    document.getElementById("accountMenu").style.display = "flex";
}