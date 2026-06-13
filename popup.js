document.getElementById("startBtn").addEventListener("click", async () => {
  const targetCount = parseInt(document.getElementById("targetCount").value) || 50;
  let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  
  if (tab.url.includes("facebook.com")) {
    document.getElementById("status").innerText = "Menyiapkan auto-scroll...";
    
    // Inject the script first
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ["content.js"]
    }, () => {
      // Check if there was an error injecting
      if (chrome.runtime.lastError) {
        document.getElementById("status").innerText = "Gagal menyuntikkan script. Coba refresh halaman FB.";
        return;
      }
      
      // Send message to start
      chrome.tabs.sendMessage(tab.id, { action: "start", targetCount: targetCount }, (response) => {
        if (chrome.runtime.lastError) {
          document.getElementById("status").innerText = "Harap refresh halaman Facebook Anda terlebih dahulu.";
        } else {
          document.getElementById("startBtn").style.display = "none";
          document.getElementById("stopBtn").style.display = "block";
          document.getElementById("status").innerText = "Auto-scrolling dimulai! Biarkan tab ini tetap terbuka.";
        }
      });
    });
  } else {
    document.getElementById("status").innerText = "Harap buka halaman Facebook (Group/Beranda/Profil) terlebih dahulu.";
  }
});

document.getElementById("stopBtn").addEventListener("click", async () => {
  let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (tab) {
    chrome.tabs.sendMessage(tab.id, { action: "stop" });
    document.getElementById("status").innerText = "Proses dihentikan secara manual. File sedang diunduh...";
    document.getElementById("startBtn").style.display = "block";
    document.getElementById("stopBtn").style.display = "none";
  }
});

// Listen for updates from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "update") {
    document.getElementById("status").innerText = `Terkumpul: ${request.count} postingan... (Sedang scroll)`;
  } else if (request.action === "done") {
    document.getElementById("status").innerText = `Selesai! Berhasil mengunduh ${request.count} postingan.`;
    document.getElementById("startBtn").style.display = "block";
    document.getElementById("stopBtn").style.display = "none";
  }
});
