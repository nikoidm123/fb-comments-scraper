if (typeof window.fbScraperInjected === "undefined") {
  window.fbScraperInjected = true;
  
  let scrapingInterval = null;
  let collectedPosts = new Set();

  function isIndonesian(text) {
    // Regex kata-kata khusus yang sangat sering muncul di bahasa Indonesia baku/gaul, 
    // tapi jarang di dialek asli Cirebon/Indramayu ngoko.
    const idIndicators = /\b(yang|tidak|kamu|saya|dengan|untuk|kalau|sudah|karena|bagaimana|apakah|atau|aku|sangat|enggak|nggak|bisa|hanya)\b/gi;
    const matches = text.match(idIndicators);
    if (!matches) return false;
    
    const count = matches.length;
    const totalWords = text.split(/\s+/).length;
    
    // Jika kalimat pendek (di bawah 20 kata) dan punya >= 2 kata Indonesia, skip.
    // Jika kalimat panjang dan punya >= 3 kata Indonesia, skip.
    if (totalWords < 20 && count >= 2) return true;
    if (totalWords >= 20 && count >= 3) return true;
    
    return false;
  }

  function extractPosts() {
    // 1. Klik otomatis tombol "Lihat selengkapnya" atau "See more" agar teks terbuka penuh
    const buttons = document.querySelectorAll('div[role="button"]');
    buttons.forEach((btn) => {
      const btnText = btn.innerText;
      if (btnText && (btnText.includes("Lihat selengkapnya") || btnText.includes("See more") || btnText.includes("Selengkapnya"))) {
        try { btn.click(); } catch (e) {}
      }
    });

    // 2. Ekstrak teks
    const elements = document.querySelectorAll('div[data-ad-comet-preview="message"], div[dir="auto"]');
    elements.forEach((el) => {
      const text = el.innerText.trim();
      
      // Jika teks masih belum terbuka penuh (misal proses klik tadi telat/gagal), maka di-skip saja
      if (text.includes("Lihat selengkapnya") || text.includes("See more") || text.includes("Selengkapnya")) {
        return; // skip post ini
      }
      
      // Skip jika teks terdeteksi dominan bahasa Indonesia
      if (isIndonesian(text)) {
        return;
      }
      
      // Heuristik memfilter tombol dan teks super pendek
      if (text.length > 20 && !text.includes("Suka") && !text.includes("Komentari") && !text.includes("Bagikan")) {
        collectedPosts.add(text);
      }
    });
  }

  function downloadData() {
    if (collectedPosts.size === 0) {
      alert("Tidak ada data yang berhasil diambil.");
      return;
    }
    const data = Array.from(collectedPosts).join("\n\n---------------------------------\n\n");
    const blob = new Blob([data], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `fb_posts_hasil_scrape_${new Date().getTime()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "start") {
      if (scrapingInterval) clearInterval(scrapingInterval);
      collectedPosts.clear();
      
      let previousHeight = 0;
      let stuckCount = 0;
      
      // Loop untuk scroll down tiap 2 detik
      scrapingInterval = setInterval(() => {
        extractPosts();
        
        // Buat cuplikan untuk Mode Preview (ambil 3 postingan terakhir)
        const arr = Array.from(collectedPosts);
        const previewTxt = arr.slice(-3).join("\n---\n");
        
        // Kirim update angka dan preview ke popup
        chrome.runtime.sendMessage({ action: "update", count: collectedPosts.size, preview: previewTxt });
        
        // Cek jika sudah mencapai target
        if (collectedPosts.size >= request.targetCount) {
          clearInterval(scrapingInterval);
          downloadData();
          chrome.runtime.sendMessage({ action: "done", count: collectedPosts.size });
          return;
        }
        
        // Scroll ke bawah
        window.scrollTo(0, document.body.scrollHeight);
        
        // Deteksi mentok (sudah di paling bawah tapi tidak memuat post baru)
        if (document.body.scrollHeight === previousHeight) {
          stuckCount++;
          if (stuckCount > 6) { // Jika mentok selama 12 detik
            clearInterval(scrapingInterval);
            downloadData();
            chrome.runtime.sendMessage({ action: "done", count: collectedPosts.size });
          }
        } else {
          stuckCount = 0;
          previousHeight = document.body.scrollHeight;
        }
        
      }, 2000);
      
      sendResponse({ status: "started" });
    } 
    else if (request.action === "download_only") {
      downloadData();
      sendResponse({ status: "downloaded" });
    }
    else if (request.action === "stop") {
      if (scrapingInterval) {
        clearInterval(scrapingInterval);
        downloadData();
      }
      sendResponse({ status: "stopped" });
    }
    return true; // Keep message channel open for async
  });
}
