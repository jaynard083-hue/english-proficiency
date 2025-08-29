// Year
document.querySelectorAll('#year').forEach(n => n.textContent = new Date().getFullYear());

// Copy-to-clipboard for GCash number
document.querySelectorAll('[data-copy]').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = document.querySelector(btn.getAttribute('data-copy'));
    const text = target?.textContent?.trim();
    if (!text) return;
    navigator.clipboard.writeText(text).then(() => {
      btn.textContent = 'Copied!';
      setTimeout(() => (btn.textContent = 'Copy'), 1200);
    });
  });
});

// Theme toggle (persisted)
const themeToggle = document.getElementById('themeToggle');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const saved = localStorage.getItem('theme') || (prefersDark ? 'dark' : 'dark');
applyTheme(saved);

themeToggle?.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  applyTheme(next);
  localStorage.setItem('theme', next);
});

function applyTheme(mode){
  document.documentElement.dataset.theme = mode;
  if(mode === 'light'){
    document.documentElement.style.setProperty('--bg','#f6f7fb');
    document.documentElement.style.setProperty('--bg2','#eef1f7');
    document.documentElement.style.setProperty('--text','#0f1320');
    document.documentElement.style.setProperty('--muted','#4b5570');
    document.documentElement.style.setProperty('--card','#ffffffaa');
    document.documentElement.style.setProperty('--border','#e7e9f2');
    document.documentElement.style.setProperty('--shadow','0 10px 30px rgba(0,0,0,.06)');
  }else{
    // values revert via CSS root
    document.documentElement.style.removeProperty('--bg');
    document.documentElement.style.removeProperty('--bg2');
    document.documentElement.style.removeProperty('--text');
    document.documentElement.style.removeProperty('--muted');
    document.documentElement.style.removeProperty('--card');
    document.documentElement.style.removeProperty('--border');
    document.documentElement.style.removeProperty('--shadow');
  }
}
