const welcomeButton = document.querySelector("#welcome-button");
const welcomeMessage = document.querySelector("#welcome-message");
const octocat = document.querySelector("#octocat");

welcomeButton.addEventListener("click", () => {
  welcomeMessage.textContent = "Welcome to the Spoon-Knife practice project!";
});

function showOctocat() {
  octocat.hidden = false;
}

octocat.addEventListener("load", showOctocat);
if (octocat.complete && octocat.naturalWidth > 0) {
  showOctocat();
}
