// click 
document.querySelectorAll(".ahmed").forEach(function (item) {
  item.onclick = function (event) {
    document.querySelector("#demo").style.color = item.dataset.colorrr;
    document.querySelector("#demo").style.textAlign = item.dataset.align;
  };
});

// to do list 

document.querySelector("#myForm").addEventListener("submit", function (event) {
  var works = document.querySelector("#works").value;
  var result = document.querySelector("#result");

  if (works == "") {
    alert("Enter Data");
    event.preventDefault();
  } else {
    var myLi = document.createElement("li");

    myLi.className =
      "list-group-item d-flex justify-content-between align-items-center";

    myLi.innerHTML = `
        <span>${works}</span>
        <button class="btn btn-danger btn-sm">Delete</button>
    `;

    result.append(myLi);

    myLi.querySelector("button").addEventListener("click", function () {
      myLi.remove();
    });

    document.querySelector("#works").value = "";
    event.preventDefault();
  }
});
