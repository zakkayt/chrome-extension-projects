document.getElementById("save").addEventListener("click", () => {
  const color = document.getElementById("color").value;
  chrome.storage.sync.set({ highlightColor: color }, () => {
    alert("Saved!");
  });
});
