// ================== SELECT ELEMENTS ==================
let inputUserName = document.querySelector(".get-repose input:first-child"),
  btnGetRepo = document.querySelector(".get-repose input:last-child"),
  showDataDiv = document.querySelector(".show-data");

// ================== EVENTS ===========================
btnGetRepo.onclick = getRepos;

// ================== FUNCTIONS ========================
async function getRepos() {
  if (inputUserName.value == "") {
    showDataDiv.innerHTML = "<span>UserName con't be Empty</span>";
  } else {
    try {
      showDataDiv.innerHTML = "";
      const response = await fetch(
        `https://api.github.com/users/${inputUserName.value}/repos`
      );
      if (!response.ok) throw new Error("User not found or API limit exceeded");

      const repositories = await response.json();
      repositories.forEach((repo) => {
        createRepoCard(repo);
      });
    } catch (error) {
      showDataDiv.innerHTML = `<span>${error.message}</span>`;
    }
  }
}

function createRepoCard(repo) {
  const mainDiv = document.createElement("div");

  const repoName = document.createTextNode(repo.name);

  mainDiv.appendChild(repoName);

  let theUrl = document.createElement("a");

  theUrl.appendChild(document.createTextNode("Visite"));

  theUrl.href = `https://github.com/${inputUserName.value}/${repo.name}`;
  theUrl.setAttribute("target", "_blank");

  let idSpan = document.createElement("span");
  idSpan.appendChild(document.createTextNode(`id ${repo.id}`));

  mainDiv.className = "repo-box";

  mainDiv.appendChild(idSpan);
  mainDiv.appendChild(theUrl);
  showDataDiv.append(mainDiv);
}

// ================== LOAD ON REFRESH ==================
window.onload = function () {
  inputUserName.focus();
};
