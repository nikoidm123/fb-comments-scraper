document.getElementById("startBtn").addEventListener("click", async () => {
  const targetCount = parseInt(document.getElementById("targetCount").value) || 50;
  let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  
  if (tab.url.includes("facebook.com")) {
    document.getElementById("status").innerText = "Menyiapkan auto-scroll...";
    
    chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ["content.js"] }, () => {
      chrome.tabs.sendMessage(tab.id, { action: "start", targetCount: targetCount }, (response) => {
        if (!chrome.runtime.lastError) {
          document.getElementById("startBtn").style.display = "none";
          document.getElementById("stopBtn").style.display = "block";
          document.getElementById("downloadBtn").style.display = "block";
          document.getElementById("status").innerText = "Auto-scrolling dimulai!";
        }
      });
    });
  } else {
    document.getElementById("status").innerText = "Harap buka halaman Facebook.";
  }
});

document.getElementById("stopBtn").addEventListener("click", async () => {
  let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (tab) {
    chrome.tabs.sendMessage(tab.id, { action: "stop" });
    document.getElementById("status").innerText = "Dihentikan secara manual.";
    document.getElementById("startBtn").style.display = "block";
    document.getElementById("stopBtn").style.display = "none";
    document.getElementById("downloadBtn").style.display = "none";
  }
});

document.getElementById("downloadBtn").addEventListener("click", async () => {
  let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (tab) {
    chrome.tabs.sendMessage(tab.id, { action: "download_only" });
    // Tetap jalan, jadi tidak merubah status tombol stop/start
  }
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "update") {
    document.getElementById("status").innerText = `Terkumpul: ${request.count} data (Sedang scroll...)`;
    if(request.preview) {
      document.getElementById("previewArea").value = request.preview;
    }
  } else if (request.action === "done") {
    document.getElementById("status").innerText = `Selesai! Berhasil mengunduh ${request.count} data.`;
    document.getElementById("startBtn").style.display = "block";
    document.getElementById("stopBtn").style.display = "none";
    document.getElementById("downloadBtn").style.display = "none";
  }
});
