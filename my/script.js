document.addEventListener("DOMContentLoaded", () => {
  const linksList = document.getElementById("linksList");
  const searchInput = document.getElementById("searchInput");

  // دالة لإنشاء بطاقة رابط
  function createLink(l) {
    const a = document.createElement("a");
    a.className = "link-card";
    a.href = l.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    const fav = document.createElement("div");
    fav.className = "favicon";
    fav.textContent = l.tag;
    a.appendChild(fav);
    const meta = document.createElement("div");
    meta.className = "link-meta";
    const t = document.createElement("div");
    t.className = "link-title";
    t.textContent = l.title;
    meta.appendChild(t);
    const d = document.createElement("div");
    d.className = "link-desc";
    d.textContent = l.desc;
    meta.appendChild(d);
    a.appendChild(meta);
    return a;
  }

  // جلب الروابط من API
  async function loadLinks() {
    try {
      linksList.innerHTML = '<div class="loading">جارٍ تحميل الروابط...</div>';
      const response = await fetch('/api/links');
      const links = await response.json();
      linksList.innerHTML = ''; // إزالة رسالة التحميل
      links.forEach(l => linksList.appendChild(createLink(l)));
    } catch (error) {
      linksList.innerHTML = '<div class="loading">خطأ في تحميل الروابط!</div>';
      console.error('Error fetching links:', error);
    }
  }

  // فلترة الروابط بناءً على البحث
  searchInput.addEventListener("input", async () => {
    const query = searchInput.value.toLowerCase();
    try {
      const response = await fetch('/api/links');
      const links = await response.json();
      linksList.innerHTML = '';
      const filteredLinks = links.filter(l => 
        l.title.toLowerCase().includes(query) || l.desc.toLowerCase().includes(query)
      );
      filteredLinks.forEach(l => linksList.appendChild(createLink(l)));
      if (filteredLinks.length === 0) {
        linksList.innerHTML = '<div class="loading">لا توجد نتائج!</div>';
      }
    } catch (error) {
      linksList.innerHTML = '<div class="loading">خطأ في البحث!</div>';
      console.error('Error filtering links:', error);
    }
  });

  // تحميل الروابط عند بدء الصفحة
  loadLinks();
});