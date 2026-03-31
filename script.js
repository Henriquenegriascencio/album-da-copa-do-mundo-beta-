// dados de exemplo
const featuredStickers = [
  { id: 1, name: "Neymar Jr.", country: "Brasil", rarity: "Rara", img: "https://www.oeste360.com/images/noticias/51753/b80def233a9df4b0343fb48ec95e2a36.jpg" },
  { id: 2, name: "Kylian Mbappé", country: "França", rarity: "Épica", img: "https://http2.mlstatic.com/D_NQ_NP_943932-MLB89226414310_082025-O.webp" },
  { id: 3, name: "Lionel Messi", country: "Argentina", rarity: "Lendária", img: "https://photos.enjoei.com.br/figurinha-lionel-messi-do-album-da-copa-2022/1200xN/czM6Ly9waG90b3MuZW5qb2VpLmNvbS5ici9wcm9kdWN0cy8xMTk2MzExNi9jOTMyNzJiZTA4NmE3YTE4YTZiYTcyOWI0MDk4NDUwMS5qcGc" },
  { id: 4, name: "Cristiano Ronaldo", country: "Portugal", rarity: "Rara", img: "https://http2.mlstatic.com/D_NQ_NP_931969-MLB52632800257_112022-O.webp" },
  { id: 5, name: "Vinícius Jr.", country: "Brasil", rarity: "Comum", img: "https://http2.mlstatic.com/D_NQ_NP_847317-MLA99533821888_122025-O.webp" }
];

document.addEventListener('DOMContentLoaded', function () {
  const menuBtn = document.getElementById('menu-btn');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('overlay');
  const logoutBtn = document.getElementById('logout');
  const navItems = document.querySelectorAll('.nav-list li[data-section]');
  const content = document.getElementById('content');

  if (!menuBtn || !sidebar || !overlay || !content) {
    console.error('Elementos essenciais não encontrados no DOM.');
    return;
  }

  function openMenu() {
    sidebar.classList.remove('hidden');
    overlay.classList.remove('hidden');
    sidebar.setAttribute('aria-hidden', 'false');
  }
  function closeMenu() {
    sidebar.classList.add('hidden');
    overlay.classList.add('hidden');
    sidebar.setAttribute('aria-hidden', 'true');
  }

  menuBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    if (sidebar.classList.contains('hidden')) openMenu(); else closeMenu();
  });

  overlay.addEventListener('click', closeMenu);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
  logoutBtn && logoutBtn.addEventListener('click', function () { window.location.href = 'login.html'; });

  navItems.forEach(function (li) {
    li.addEventListener('click', function () {
      const section = li.getAttribute('data-section');
      renderSection(section);
      closeMenu();
    });
  });

  // renderiza seção inicial e figurinhas
  renderSection('destaques');
  renderFeatured();
});

// renderiza conteúdo das seções (simples)
function renderSection(section) {
  const content = document.getElementById('content');
  if (!content) return;

  if (section === 'destaques') {
    content.innerHTML = `
      <section id="destaques" class="card">
        <h2>Figurinhas em Destaque</h2>
        <div class="figurinhas"></div>
      </section>
    `;
    renderFeatured();
  } else if (section === 'album') {
    content.innerHTML = `<section class="card"><h2>Meu Álbum</h2><p>Visualize suas figurinhas coladas e as que faltam.</p></section>`;
  } else if (section === 'trocas') {
    content.innerHTML = `<section class="card"><h2>Pedidos de Troca</h2><ul><li>Henrique quer trocar Neymar por Messi <button class="btn-small">Propor troca</button></li></ul></section>`;
  } else if (section === 'ranking') {
    content.innerHTML = `<section class="card"><h2>Ranking</h2><ol><li>Henrique - 120 figurinhas</li><li>Ana - 110 figurinhas</li></ol></section>`;
  } else if (section === 'config') {
    content.innerHTML = `<section class="card"><h2>Configurações</h2><p>Preferências do usuário e tema.</p></section>`;
  }
}

// renderização segura via DOM (evita innerHTML problemático)
function renderFeatured() {
  const container = document.querySelector('#content #destaques .figurinhas');
  if (!container) return;
  container.innerHTML = '';

  featuredStickers.forEach(sticker => {
    const card = document.createElement('div');
    card.className = 'figurinha-card';

    const imgWrap = document.createElement('div');
    imgWrap.className = 'figurinha-img';
    const img = document.createElement('img');
    img.src = sticker.img;
    img.alt = sticker.name;
    imgWrap.appendChild(img);

    const info = document.createElement('div');
    info.className = 'figurinha-info';

    const name = document.createElement('strong');
    name.className = 'player-name';
    name.textContent = sticker.name;

    const meta = document.createElement('div');
    meta.className = 'player-meta';
    meta.innerHTML = `${sticker.country} • <span class="rarity ${sticker.rarity.toLowerCase()}">${sticker.rarity}</span>`;

    const actions = document.createElement('div');
    actions.className = 'figurinha-actions';

    const btnTrade = document.createElement('button');
    btnTrade.className = 'btn btn-small';
    btnTrade.textContent = 'Propor troca';
    btnTrade.addEventListener('click', () => proposeTrade(sticker.id));

    const btnView = document.createElement('button');
    btnView.className = 'btn btn-outline btn-small';
    btnView.textContent = 'Ver';
    btnView.addEventListener('click', () => viewSticker(sticker.id));

    actions.appendChild(btnTrade);
    actions.appendChild(btnView);

    info.appendChild(name);
    info.appendChild(meta);
    info.appendChild(actions);

    card.appendChild(imgWrap);
    card.appendChild(info);

    container.appendChild(card);
  });
}

function proposeTrade(id) {
  const s = featuredStickers.find(x => x.id === id);
  alert(`Propor troca por ${s.name} (${s.country})`);
}

function viewSticker(id) {
  const s = featuredStickers.find(x => x.id === id);
  alert(`${s.name}\nPaís: ${s.country}\nRaridade: ${s.rarity}`);
}

document.addEventListener('DOMContentLoaded', function () {
  const menuBtn = document.getElementById('menu-btn');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('overlay');

  if (!menuBtn || !sidebar || !overlay) {
    console.error('menu-btn, sidebar ou overlay não encontrados');
    return;
  }

  menuBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    if (sidebar.classList.contains('visible')) closeMenu(); else openMenu();
  });

  overlay.addEventListener('click', closeMenu);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });
});

// assume openMenu/closeMenu já definidos
const navItems = document.querySelectorAll('.nav-list li[data-section]');
navItems.forEach(function (li) {
  li.addEventListener('click', function () {
    const section = li.getAttribute('data-section');
    renderSection(section);   // atualiza conteúdo
    closeMenu();              // fecha o menu imediatamente
  });
});

const sidebar = document.getElementById('sidebar');

sidebar.addEventListener('click', function (e) {
  const li = e.target.closest('li[data-section]');
  if (!li) return;
  const section = li.getAttribute('data-section');
  renderSection(section);
  closeMenu();
});

function closeMenu() {
  sidebar.classList.remove('visible');   // ou adiciona 'hidden', conforme seu CSS
  overlay.classList.add('hidden');
  sidebar.setAttribute('aria-hidden', 'true');
}

function openMenu() {
  sidebar.classList.add('visible');
  overlay.classList.remove('hidden');
  sidebar.setAttribute('aria-hidden', 'false');
}

// --- utilitários já existentes: loadCollection(), saveCollection(), makeId(), toggleCollected(), addSticker(), removeSticker()

// Renderiza a seção Meu Álbum
function renderAlbum() {
  // esconde outras seções e mostra a seção do álbum
  document.querySelectorAll('section.card').forEach(s => s.style.display = 'none');
  const albumSection = document.getElementById('meu-album');
  if (!albumSection) return;
  albumSection.style.display = 'block';

  const collection = loadCollection();
  const total = collection.length;
  const collectedCount = collection.filter(s => s.collected).length;

  // atualiza resumo e progresso
  const progressText = document.getElementById('progress-text');
  const progressFill = document.getElementById('progress-fill');
  progressText.textContent = `${collectedCount} coladas / ${total} total`;
  const pct = total === 0 ? 0 : Math.round((collectedCount / total) * 100);
  progressFill.style.width = `${pct}%`;

  // detecta repetidas (count > 1)
  const duplicates = collection.filter(s => (s.count || 1) > 1);

  // mostra/oculta aviso
  const dupAlert = document.getElementById('duplicate-alert');
  if (duplicates.length > 0) {
    dupAlert.classList.remove('hidden');
  } else {
    dupAlert.classList.add('hidden');
  }

  // renderiza grid do álbum
  const grid = document.getElementById('album-grid');
  grid.innerHTML = '';
  if (collection.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty';
    empty.textContent = 'Seu álbum está vazio. Adicione figurinhas em Destaques ou importe sua coleção.';
    grid.appendChild(empty);
    return;
  }

  collection.forEach(s => {
    const card = document.createElement('div');
    card.className = 'figurinha-card';

    const imgWrap = document.createElement('div');
    imgWrap.className = 'figurinha-img';
    const img = document.createElement('img');
    img.src = s.image || 'https://via.placeholder.com/160x200?text=Sem+Imagem';
    img.alt = s.name;
    imgWrap.appendChild(img);

    const info = document.createElement('div');
    info.className = 'figurinha-info';

    const name = document.createElement('strong');
    name.className = 'player-name';
    name.textContent = `${s.number || ''} ${s.name}`;

    const meta = document.createElement('div');
    meta.className = 'player-meta';
    meta.innerHTML = `${s.team} • <span class="rarity ${s.rarity.toLowerCase()}">${s.rarity}</span>`;

    const meta2 = document.createElement('div');
    meta2.className = 'player-meta small';
    meta2.textContent = `Coladas: ${s.collected ? 'Sim' : 'Não'} • Extras: ${s.count ? s.count - (s.collected ? 1 : 0) : 0}`;

    const actions = document.createElement('div');
    actions.className = 'figurinha-actions';

    const btnToggle = document.createElement('button');
    btnToggle.className = 'btn-small';
    btnToggle.textContent = s.collected ? 'Descolar' : 'Colar';
    btnToggle.addEventListener('click', () => {
      toggleCollected(s.id);
      renderAlbum();
    });

    const btnRemove = document.createElement('button');
    btnRemove.className = 'btn-small btn-outline';
    btnRemove.textContent = 'Remover';
    btnRemove.addEventListener('click', () => {
      if (confirm(`Remover ${s.name} do álbum?`)) {
        removeSticker(s.id);
        renderAlbum();
      }
    });

    actions.appendChild(btnToggle);
    actions.appendChild(btnRemove);

    info.appendChild(name);
    info.appendChild(meta);
    info.appendChild(meta2);
    info.appendChild(actions);

    card.appendChild(imgWrap);
    card.appendChild(info);

    grid.appendChild(card);
  });
}

// Mostra lista de repetidas em modal simples (alert) ou console
function viewDuplicates() {
  const duplicates = loadCollection().filter(s => (s.count || 1) > 1);
  if (duplicates.length === 0) {
    alert('Nenhuma figurinha repetida encontrada.');
    return;
  }
  // cria texto resumido
  const lines = duplicates.map(d => `${d.name} (${d.team}) — extras: ${d.count - (d.collected ? 1 : 0)}`);
  // mostra em uma janela simples (pode trocar por modal)
  alert('Figurinhas repetidas:\n\n' + lines.join('\n'));
}

// Mescla automaticamente repetidas: mantém uma colada (se já estiver) e soma extras em count = 1 quando apropriado
function mergeDuplicates() {
  const col = loadCollection();
  let changed = false;
  col.forEach(s => {
    if ((s.count || 1) > 1) {
      // mantém collected como está; reduz count para 1 + extras armazenados em count
      // aqui vamos transformar para: se colada, count = 1 + extras; se não colada, mantemos count e não alteramos collected
      // para simplificar, vamos reduzir count para 1 (uma colada) e manter extras em countExtra (opcional)
      const extras = (s.count || 1) - 1;
      if (extras > 0) {
        // mantém uma unidade como colada se já não estiver colada
        if (!s.collected) {
          s.collected = true;
        }
        s.count = 1 + extras; // mantém contagem, mas você pode ajustar a lógica conforme preferir
        changed = true;
      }
    }
  });
  if (changed) {
    saveCollection(col);
    renderAlbum();
    alert('Repetidas mescladas automaticamente.');
  } else {
    alert('Nenhuma repetida para mesclar.');
  }
}

// conecta botões do aviso ao carregar a página
document.addEventListener('DOMContentLoaded', function () {
  const viewBtn = document.getElementById('view-duplicates');
  const mergeBtn = document.getElementById('merge-duplicates');

  viewBtn && viewBtn.addEventListener('click', viewDuplicates);
  mergeBtn && mergeBtn.addEventListener('click', function () {
    if (confirm('Mesclar repetidas automaticamente?')) mergeDuplicates();
  });

  // garante que ao clicar em "Meu Álbum" no menu, a função renderAlbum seja chamada
  const albumMenu = document.querySelector('.nav-list li[data-section="album"]');
  if (albumMenu) {
    albumMenu.addEventListener('click', function () {
      renderAlbum();
      // fecha menu se existir função closeMenu
      if (typeof closeMenu === 'function') closeMenu();
    });
  }
});
