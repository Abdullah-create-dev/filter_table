function filterTable(category, clickedBtn) {
  let table = document.getElementById("myTable");
  let rows = table.getElementsByTagName("tr");
  table.style.display = "table";

  for (let i = 0; i < rows.length; i++) {
    if (i === 0) continue;
    let row = rows[i];
    row.style.display = (category === "all" || row.classList.contains(category)) ? "" : "none";
  }

  document.querySelectorAll(".btn").forEach(btn => btn.classList.remove("active"));
  clickedBtn.classList.add("active");
}

function searchFilter() {
  let input = document.getElementById("searchBox").value.toLowerCase().trim();
  let table = document.getElementById("myTable");
  let rows = table.getElementsByTagName("tr");

  table.style.display = input ? "table" : "none";

  for (let i = 0; i < rows.length; i++) {
    if (i === 0) continue;
    let name = rows[i].cells[0].textContent.toLowerCase();
    rows[i].style.display = name.includes(input) ? "" : "none";
  }
}