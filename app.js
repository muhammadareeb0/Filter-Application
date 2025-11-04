
let container = document.getElementById("container");

function filterSelection(category) {
  let divs = container.childNodes;
  for (let i = 0; i < divs.length; i++) {
    if (divs[i].nodeType === 1) {if (divs[i].className.indexOf(category) !== -1) {
        divs[i].style.display = "";
      } else {
        divs[i].style.display = "none";
      }
    }
  }
}