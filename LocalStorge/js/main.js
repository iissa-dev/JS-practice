// ================== SELECT ELEMENTS ==================
let input = document.getElementById("input-item"),
  btnsSpan = document.querySelectorAll(".buttons span"),
  result = document.querySelector(".result span"),
  inputValue;
// ================== EVENTS ===========================
input.addEventListener("input", (e) => {
  inputValue = e.target.value;
});

btnsSpan.forEach((span) => {
  span.addEventListener("click", (e) => {
    if (e.target.className === "check-item") {
      checkItem();
    }
    if (e.target.className === "add-item") {
      addItem();
    }
    if (e.target.className === "delete-item") {
      deleteItem();
    }
    if (e.target.className === "show-items") {
      showItems();
    }
  });
});
// ================== FUNCTIONS ========================
function isEmpty() {
  if (input.value === "") {
    result.innerHTML = "Input Can't be Empty";
    return true;
  }

  return false;
}

function checkItem() {
  if (!isEmpty()) {
    if (localStorage.getItem(inputValue)) {
      result.innerHTML = `Found Local Storage Item Called <span>${inputValue}</span>`;
    } else {
      result.innerHTML = `No Local Storage Item With Name <span>${inputValue}</span>`;
    }

    input.value = "";
  }
}

function addItem() {
  if (!isEmpty()) {
    localStorage.setItem(`${inputValue}`, "Test");
    result.innerHTML = `Add Item To Local Storage Successfully With Name <span>${inputValue}</span>`;
  }
}

function deleteItem() {
  if (!isEmpty()) {
    if (localStorage.getItem(inputValue)) {
      localStorage.removeItem(inputValue);
      result.innerHTML = `Local Storage Item Called <span>${inputValue}</span> Has Been Deleted`;
    } else {
      result.innerHTML = `No Local Storage Item With Name <span>${inputValue}</span>`;
    }
  }
}

function showItems() {
  if (localStorage.length) {
    result.innerHTML = "";
    for (let [key, value] of Object.entries(localStorage)) {
      result.innerHTML += `<span class="keys">${key}</span>`;
    }
  } else {
    result.innerHTML = `Loacal Storage Is Empty`;
  }
}
// ================== LOAD ON REFRESH ==================
window.onload = function () {
  input.focus();
};
