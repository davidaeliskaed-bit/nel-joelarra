// ── DONNÉES ──
const MOVIES = [
    { title: "Blade Runner 3", year: 2024, rating: "8.7", genre: "Sci-Fi", duration: "2h 22min", thumb: "", video:"../film/SPIDER-MAN___BRAND_NEW_DAY_Bande_Annonce_VF__2026_(480p).mp4" },
    { title: "John Wick 5", year: 2024, rating: "8.3", genre: "Action", duration: "2h 05min", thumb: "https://images.unsplash.com/photo-1512070679279-8988d32161be?w=400&q=80" },
    { title: "Inception 2", year: 2024, rating: "9.0", genre: "Thriller", duration: "2h 38min", thumb: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&q=80" },
    { title: "Parasite 2", year: 2024, rating: "8.9", genre: "Thriller", duration: "2h 12min", thumb: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&q=80" },
    { title: "The Dark Knight 2", year: 2024, rating: "9.2", genre: "Action", duration: "2h 55min", thumb: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&q=80" },
    { title: "La La Land 2", year: 2024, rating: "7.9", genre: "Comédie", duration: "1h 58min", thumb: "https://images.unsplash.com/photo-1492571350019-22de08371fd3?w=400&q=80" },
    { title: "Midsommar 2", year: 2024, rating: "7.6", genre: "Horreur", duration: "2h 20min", thumb: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&q=80" },
    { title: "Everything Everywhere", year: 2024, rating: "8.8", genre: "Comédie", duration: "2h 19min", thumb: "https://images.unsplash.com/photo-1542296332-2e4473faf563?w=400&q=80" },
    { title: "Mad Max: Fury Road 2", year: 2024, rating: "8.5", genre: "Action", duration: "2h 10min", thumb: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&q=80" },
    { title: "Spirited Away 2", year: 2024, rating: "9.3", genre: "Animation", duration: "1h 55min", thumb: "https://images.unsplash.com/photo-1518791841217-8f162f1912da?w=400&q=80" },
  ];


  
  const tagMap = { "Sci-Fi":"", "Action":"action", "Thriller":"thriller", "Comédie":"comedy", "Drame":"drama", "Animation":"", "Horreur":"" };
  let currentCat = "Tous";
  let currentMovieData = null;
  
  function getTagClass(genre) {
    return tagMap[genre] || "";
  }
  
  function renderMovies(list) {
    const grid = document.getElementById('moviesGrid');
    if (!list.length) {
      grid.innerHTML = '<p style="color:var(--muted); grid-column:1/-1; text-align:center; padding:2rem;">Aucun film trouvé.</p>';
      return;
    }
    grid.innerHTML = list.map(m => `
      <div class="movie-card" onclick='openModal(${JSON.stringify(m)})'>
        <img class="card-thumb" src="${m.thumb}" alt="${m.title}" loading="lazy">
        <div class="card-overlay">
          <div class="play-icon">
            <svg viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          </div>
          <div class="overlay-btns">
            <button class="ov-btn watch">▶ Regarder</button>
            <button class="ov-btn dl" onclick="event.stopPropagation(); showToast('Téléchargement démarré…')">⬇</button>
          </div>
        </div>
        <div class="card-body">
          <div class="card-title">${m.title}</div>
          <div class="card-meta">
            <span class="card-rating">★ ${m.rating}</span>
            <span>${m.year}</span>
            <span class="card-tag ${getTagClass(m.genre)}">${m.genre}</span>
          </div>
        </div>
      </div>
    `).join('');
  }
  
  function filterMovies(q) {
    const lq = q.toLowerCase();
    const filtered = MOVIES.filter(m =>
      (currentCat === "Tous" || m.genre === currentCat) &&
      (m.title.toLowerCase().includes(lq) || m.genre.toLowerCase().includes(lq))
    );
    renderMovies(filtered);
  }
  
  function setCat(btn, cat) {
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCat = cat;
    filterMovies(document.getElementById('searchInput').value);
  }
  
  function openModal(movie) {
    currentMovieData = movie;
    const modal = document.getElementById('videoModal');
    const video = document.getElementById('mainVideo');
    document.getElementById('modal-title').textContent = movie.title;
    document.getElementById('modal-rating').textContent = '★ ' + movie.rating;
    document.getElementById('modal-genre').textContent = movie.genre;
    document.getElementById('modal-year').textContent = movie.year;
    document.getElementById('modal-duration').textContent = movie.duration;
    
                      //video//
    video.src = '../film/Arcane__Season_2___Isha_Pulls_the_Trigger(480p).mp4';
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    video.play().catch(() => {});
  }
  
  function closeModal() {
    const modal = document.getElementById('videoModal');
    const video = document.getElementById('mainVideo');
    video.pause();
    video.src = '';
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
  
  function handleOverlayClick(e) {
    if (e.target === document.getElementById('videoModal')) closeModal();
  }
  
  function triggerDownload() {
    showToast('Téléchargement démarré…');
  }

       //  scroll  //

      
  
       // Message Action effectuée //
  
  function showToast(msg) {
    const t = document.getElementById('toast');
    document.getElementById('toast-msg').textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3000);
  }

      // code panel  //
  
  function switchTab(name) {
    document.querySelectorAll('.code-tab').forEach((t,i) => {
      const tabs = ['html','css','js'];
      t.classList.toggle('active', tabs[i] === name);
    });
    document.querySelectorAll('.code-panel').forEach(p => {
      p.classList.toggle('active', p.id === 'panel-' + name);
    });
  }
  
  function copyCode(id) {
    const pre = document.getElementById(id);
    const text = pre.innerText;
    navigator.clipboard.writeText(text).then(() => showToast('Code copié dans le presse-papiers ✓'));
  }
  
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
  
  // Init
  renderMovies(MOVIES);
