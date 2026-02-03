// ===================================
// Purasangre Pro - PWA JavaScript
// ===================================

// Global App State
const App = {
  isOnline: navigator.onLine,
  currentPage: 'home',
  data: {
    races: [],
    analysis: [],
    stats: {},
    alerts: []
  },
  settings: {
    theme: 'dark',
    notifications: true,
    minConfidence: 'yellow'
  }
};

// ===================================
// Service Worker Registration
// ===================================

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => {
        console.log('✅ Service Worker registrado:', registration.scope);
        
        // Check for updates
        registration.addEventListener('updatefound', () => {
          const newWorker = registration.installing;
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              showToast('Nueva versión disponible', 'info');
            }
          });
        });
      })
      .catch(error => {
        console.error('❌ Error al registrar Service Worker:', error);
      });
  });
}

// ===================================
// PWA Install Prompt
// ===================================

let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  
  // Show install prompt after 3 seconds
  setTimeout(() => {
    showInstallPrompt();
  }, 3000);
});

function showInstallPrompt() {
  const installPrompt = document.getElementById('install-prompt');
  if (installPrompt) {
    installPrompt.classList.remove('hidden');
  }
}

function hideInstallPrompt() {
  const installPrompt = document.getElementById('install-prompt');
  if (installPrompt) {
    installPrompt.classList.add('hidden');
  }
}

// Install button handler
document.addEventListener('DOMContentLoaded', () => {
  const installButton = document.getElementById('install-button');
  const installLater = document.getElementById('install-later');
  const installClose = document.getElementById('install-close');
  
  if (installButton) {
    installButton.addEventListener('click', async () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        
        if (outcome === 'accepted') {
          showToast('¡App instalada correctamente!', 'success');
        }
        
        deferredPrompt = null;
        hideInstallPrompt();
      }
    });
  }
  
  if (installLater) {
    installLater.addEventListener('click', hideInstallPrompt);
  }
  
  if (installClose) {
    installClose.addEventListener('click', hideInstallPrompt);
  }
});

window.addEventListener('appinstalled', () => {
  console.log('✅ PWA instalada');
  showToast('¡Purasangre Pro instalado!', 'success');
  hideInstallPrompt();
});

// ===================================
// App Initialization
// ===================================

document.addEventListener('DOMContentLoaded', () => {
  initializeApp();
});

async function initializeApp() {
  // Show splash screen
  const splashScreen = document.getElementById('splash-screen');
  
  // Load settings
  loadSettings();
  
  // Load data from localStorage
  loadLocalData();
  
  // Setup event listeners
  setupEventListeners();
  
  // Check connection status
  updateConnectionStatus();
  
  // Hide splash and show app after 2 seconds
  setTimeout(() => {
    if (splashScreen) {
      splashScreen.classList.add('fade-out');
      setTimeout(() => {
        splashScreen.style.display = 'none';
        document.getElementById('app').classList.remove('hidden');
      }, 500);
    }
  }, 2000);
  
  // Initialize first page
  navigateToPage('home');
  
  console.log('✅ App inicializada');
}

// ===================================
// Settings Management
// ===================================

function loadSettings() {
  const savedSettings = localStorage.getItem('purasangre_settings');
  if (savedSettings) {
    App.settings = { ...App.settings, ...JSON.parse(savedSettings) };
  }
  applySettings();
}

function saveSettings() {
  localStorage.setItem('purasangre_settings', JSON.stringify(App.settings));
  showToast('Configuración guardada', 'success');
}

function applySettings() {
  // Apply theme
  if (App.settings.theme === 'light') {
    document.body.classList.add('light-theme');
  } else {
    document.body.classList.remove('light-theme');
  }
  
  // Update UI elements
  const themeSelect = document.getElementById('theme-select');
  if (themeSelect) {
    themeSelect.value = App.settings.theme;
  }
  
  const minConfidenceSelect = document.getElementById('min-confidence');
  if (minConfidenceSelect) {
    minConfidenceSelect.value = App.settings.minConfidence;
  }
}

// ===================================
// Local Data Management
// ===================================

function loadLocalData() {
  try {
    const savedData = localStorage.getItem('purasangre_data');
    if (savedData) {
      App.data = { ...App.data, ...JSON.parse(savedData) };
      console.log('✅ Datos cargados desde localStorage');
    }
  } catch (error) {
    console.error('❌ Error al cargar datos:', error);
  }
}

function saveLocalData() {
  try {
    localStorage.setItem('purasangre_data', JSON.stringify(App.data));
    console.log('✅ Datos guardados en localStorage');
  } catch (error) {
    console.error('❌ Error al guardar datos:', error);
  }
}

// ===================================
// Navigation
// ===================================

function setupEventListeners() {
  // Menu toggle
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      menuToggle.classList.toggle('active');
    });
  }
  
  // Navigation links
  const navLinks = document.querySelectorAll('.nav-link, .bottom-nav-item');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const page = link.getAttribute('data-page');
      navigateToPage(page);
      
      // Close menu on mobile
      if (navMenu) {
        navMenu.classList.remove('open');
      }
      if (menuToggle) {
        menuToggle.classList.remove('active');
      }
    });
  });
  
  // Quick action cards
  const actionCards = document.querySelectorAll('.action-card');
  actionCards.forEach(card => {
    card.addEventListener('click', () => {
      const action = card.getAttribute('data-action');
      navigateToPage(action);
    });
  });
  
  // Sync button
  const syncButton = document.getElementById('sync-button');
  if (syncButton) {
    syncButton.addEventListener('click', syncData);
  }
  
  // Search button
  const searchButton = document.getElementById('search-button');
  if (searchButton) {
    searchButton.addEventListener('click', searchRaces);
  }
  
  // Backtest button
  const backtestButton = document.getElementById('run-backtest');
  if (backtestButton) {
    backtestButton.addEventListener('click', runBacktest);
  }
  
  // Settings buttons
  setupSettingsListeners();
  
  // Online/offline events
  window.addEventListener('online', () => {
    App.isOnline = true;
    updateConnectionStatus();
    showToast('Conexión restaurada', 'success');
  });
  
  window.addEventListener('offline', () => {
    App.isOnline = false;
    updateConnectionStatus();
    showToast('Sin conexión - Modo offline', 'warning');
  });
  
  // Close offline banner
  const closeOfflineBanner = document.getElementById('close-offline-banner');
  if (closeOfflineBanner) {
    closeOfflineBanner.addEventListener('click', () => {
      document.getElementById('offline-banner').classList.add('hidden');
    });
  }
}

function setupSettingsListeners() {
  // Theme selector
  const themeSelect = document.getElementById('theme-select');
  if (themeSelect) {
    themeSelect.addEventListener('change', (e) => {
      App.settings.theme = e.target.value;
      saveSettings();
      applySettings();
    });
  }
  
  // Clear cache
  const clearCacheButton = document.getElementById('clear-cache-button');
  if (clearCacheButton) {
    clearCacheButton.addEventListener('click', clearCache);
  }
  
  // Export data
  const exportButton = document.getElementById('export-data-button');
  if (exportButton) {
    exportButton.addEventListener('click', exportData);
  }
  
  // Alert toggles
  const pushToggle = document.getElementById('push-notifications-toggle');
  if (pushToggle) {
    pushToggle.addEventListener('change', (e) => {
      if (e.target.checked) {
        requestNotificationPermission();
      }
    });
  }
  
  const minConfidenceSelect = document.getElementById('min-confidence');
  if (minConfidenceSelect) {
    minConfidenceSelect.addEventListener('change', (e) => {
      App.settings.minConfidence = e.target.value;
      saveSettings();
    });
  }
}

function navigateToPage(pageName) {
  // Hide all pages
  const pages = document.querySelectorAll('.page');
  pages.forEach(page => page.classList.remove('active'));
  
  // Show target page
  const targetPage = document.getElementById(`page-${pageName}`);
  if (targetPage) {
    targetPage.classList.add('active');
    App.currentPage = pageName;
    
    // Update active nav links
    const navLinks = document.querySelectorAll('.nav-link, .bottom-nav-item');
    navLinks.forEach(link => {
      if (link.getAttribute('data-page') === pageName) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
    
    // Load page data if needed
    loadPageData(pageName);
  }
}

function loadPageData(pageName) {
  switch (pageName) {
    case 'stats':
      updateStatsPage();
      break;
    case 'analysis':
      updateAnalysisPage();
      break;
    case 'alerts':
      updateAlertsPage();
      break;
    case 'settings':
      updateSettingsPage();
      break;
  }
}

// ===================================
// Connection Status
// ===================================

function updateConnectionStatus() {
  const statusElement = document.getElementById('connection-status');
  const statusDot = statusElement?.querySelector('.status-dot');
  const offlineBanner = document.getElementById('offline-banner');
  
  if (App.isOnline) {
    if (statusElement) {
      statusElement.innerHTML = '<span class="status-dot online"></span> En línea';
    }
    if (offlineBanner) {
      offlineBanner.classList.add('hidden');
    }
  } else {
    if (statusElement) {
      statusElement.innerHTML = '<span class="status-dot"></span> Sin conexión';
    }
    if (offlineBanner) {
      offlineBanner.classList.remove('hidden');
    }
  }
}

// ===================================
// Toast Notifications
// ===================================

function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  
  container.appendChild(toast);
  
  // Auto-remove after 3 seconds
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => {
      container.removeChild(toast);
    }, 300);
  }, 3000);
}

// ===================================
// Push Notifications
// ===================================

async function requestNotificationPermission() {
  if (!('Notification' in window)) {
    showToast('Las notificaciones no están soportadas', 'error');
    return;
  }
  
  const permission = await Notification.requestPermission();
  
  if (permission === 'granted') {
    showToast('Notificaciones activadas', 'success');
    
    // Subscribe to push notifications
    if ('serviceWorker' in navigator) {
      const registration = await navigator.serviceWorker.ready;
      // Here you would subscribe to push notifications with your server
      console.log('✅ Listo para notificaciones push');
    }
  } else {
    showToast('Permiso de notificaciones denegado', 'error');
  }
}

function sendLocalNotification(title, body) {
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification(title, {
      body: body,
      icon: '/icons/icon-192x192.png',
      badge: '/icons/icon-72x72.png',
      vibrate: [200, 100, 200]
    });
  }
}

// ===================================
// Search Functionality
// ===================================

async function searchRaces() {
  const searchButton = document.getElementById('search-button');
  const searchResults = document.getElementById('search-results');
  const searchLoading = document.getElementById('search-loading');
  const trackSelect = document.getElementById('track-select');
  const dateSelect = document.getElementById('date-select');
  
  if (!App.isOnline) {
    showToast('Requiere conexión a internet', 'warning');
    return;
  }
  
  // Show loading
  searchButton.disabled = true;
  searchResults.classList.add('hidden');
  searchLoading.classList.remove('hidden');
  
  try {
    // Simulate API call (replace with real API)
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock data
    const mockRaces = [
      {
        id: 1,
        track: trackSelect.value || 'Gulfstream Park',
        date: dateSelect.value || new Date().toISOString().split('T')[0],
        races: 12,
        available: true
      }
    ];
    
    App.data.races = mockRaces;
    saveLocalData();
    
    // Display results
    displaySearchResults(mockRaces);
    showToast('Carreras encontradas', 'success');
    
  } catch (error) {
    console.error('Error buscando carreras:', error);
    showToast('Error al buscar carreras', 'error');
  } finally {
    searchButton.disabled = false;
    searchLoading.classList.add('hidden');
    searchResults.classList.remove('hidden');
  }
}

function displaySearchResults(races) {
  const resultsContainer = document.getElementById('search-results');
  
  if (races.length === 0) {
    resultsContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🔍</div>
        <p>No se encontraron carreras</p>
      </div>
    `;
    return;
  }
  
  resultsContainer.innerHTML = races.map(race => `
    <div class="info-card">
      <h3>🏇 ${race.track}</h3>
      <p><strong>Fecha:</strong> ${race.date}</p>
      <p><strong>Carreras:</strong> ${race.races}</p>
      <p><strong>Estado:</strong> ${race.available ? '✅ Disponible' : '❌ No disponible'}</p>
      <button class="btn-primary" onclick="analyzeTrack('${race.track}', '${race.date}')">
        Analizar Carreras
      </button>
    </div>
  `).join('');
}

async function analyzeTrack(track, date) {
  showToast('Analizando carreras...', 'info');
  
  try {
    // Simulate analysis (replace with real logic)
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock analysis data
    const mockAnalysis = [
      {
        id: 1,
        track: track,
        race: 8,
        horse: 'Thunder Bolt',
        confidence: 'green',
        score: 85,
        odds: 3.5,
        value: 15.2,
        recommendation: 'Apuesta recomendada'
      },
      {
        id: 2,
        track: track,
        race: 9,
        horse: 'Speed Demon',
        confidence: 'yellow',
        score: 72,
        odds: 5.0,
        value: 8.5,
        recommendation: 'Apuesta moderada'
      }
    ];
    
    App.data.analysis = mockAnalysis;
    saveLocalData();
    
    showToast('Análisis completado', 'success');
    sendLocalNotification('Análisis Completado', `${mockAnalysis.length} carreras analizadas`);
    
    // Navigate to analysis page
    navigateToPage('analysis');
    
  } catch (error) {
    console.error('Error al analizar:', error);
    showToast('Error al analizar carreras', 'error');
  }
}

// ===================================
// Analysis Page
// ===================================

function updateAnalysisPage() {
  const resultsContainer = document.getElementById('analysis-results');
  const { analysis } = App.data;
  
  if (!analysis || analysis.length === 0) {
    resultsContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">📊</div>
        <p>No hay análisis disponibles</p>
        <button class="btn-secondary" onclick="navigateToPage('search')">Buscar Carreras</button>
      </div>
    `;
    return;
  }
  
  resultsContainer.innerHTML = analysis.map(item => {
    const confidenceColor = item.confidence === 'green' ? '#00d9a3' : 
                           item.confidence === 'yellow' ? '#ffd93d' : '#ff6b6b';
    const confidenceIcon = item.confidence === 'green' ? '🟢' : 
                          item.confidence === 'yellow' ? '🟡' : '🔴';
    
    return `
      <div class="info-card" style="border-left: 4px solid ${confidenceColor}">
        <div style="display: flex; justify-content: space-between; align-items: start;">
          <div>
            <h3>${confidenceIcon} ${item.horse}</h3>
            <p><strong>${item.track}</strong> - Carrera ${item.race}</p>
          </div>
          <div style="text-align: right;">
            <div style="font-size: 1.5rem; font-weight: 700; color: ${confidenceColor}">
              ${item.score}
            </div>
            <small style="color: #a8b2d1">Score</small>
          </div>
        </div>
        <div style="margin-top: 1rem; display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem;">
          <div>
            <small style="color: #a8b2d1">Odds</small>
            <div style="font-weight: 600">${item.odds.toFixed(1)}</div>
          </div>
          <div>
            <small style="color: #a8b2d1">Valor</small>
            <div style="font-weight: 600; color: ${item.value > 10 ? '#00d9a3' : '#ffd93d'}">
              +${item.value.toFixed(1)}%
            </div>
          </div>
          <div>
            <small style="color: #a8b2d1">Confianza</small>
            <div style="font-weight: 600; text-transform: capitalize">${item.confidence}</div>
          </div>
        </div>
        <p style="margin-top: 1rem; color: #a8b2d1">${item.recommendation}</p>
      </div>
    `;
  }).join('');
  
  // Setup filter chips
  const filterChips = document.querySelectorAll('.filter-chip');
  filterChips.forEach(chip => {
    chip.addEventListener('click', () => {
      filterChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      
      const filter = chip.getAttribute('data-filter');
      filterAnalysis(filter);
    });
  });
}

function filterAnalysis(filter) {
  let filtered = App.data.analysis;
  
  if (filter !== 'all') {
    filtered = filtered.filter(item => item.confidence === filter);
  }
  
  const resultsContainer = document.getElementById('analysis-results');
  
  if (filtered.length === 0) {
    resultsContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">📊</div>
        <p>No hay análisis con este filtro</p>
      </div>
    `;
    return;
  }
  
  // Re-render with filtered data
  App.data.analysis = filtered;
  updateAnalysisPage();
  App.data.analysis = filtered; // Restore original
}

// ===================================
// Statistics Page
// ===================================

function updateStatsPage() {
  // Mock stats (replace with real data)
  const stats = {
    roi: 12.5,
    winRate: 32.8,
    totalRaces: 156,
    bankroll: 1450,
    byConfidence: {
      green: { races: 45, winRate: 42.2, roi: 18.5 },
      yellow: { races: 67, winRate: 29.9, roi: 8.3 },
      red: { races: 44, winRate: 25.0, roi: -5.2 }
    }
  };
  
  // Update overview cards
  document.getElementById('stat-roi').textContent = `+${stats.roi.toFixed(1)}%`;
  document.getElementById('stat-winrate').textContent = `${stats.winRate.toFixed(1)}%`;
  document.getElementById('stat-races').textContent = stats.totalRaces;
  document.getElementById('stat-bankroll').textContent = `$${stats.bankroll}`;
  
  // Update table
  const tableBody = document.getElementById('stats-table-body');
  tableBody.innerHTML = `
    <tr>
      <td>🟢 Verde</td>
      <td>${stats.byConfidence.green.races}</td>
      <td>${stats.byConfidence.green.winRate.toFixed(1)}%</td>
      <td style="color: #00d9a3">+${stats.byConfidence.green.roi.toFixed(1)}%</td>
    </tr>
    <tr>
      <td>🟡 Amarillo</td>
      <td>${stats.byConfidence.yellow.races}</td>
      <td>${stats.byConfidence.yellow.winRate.toFixed(1)}%</td>
      <td style="color: #ffd93d">+${stats.byConfidence.yellow.roi.toFixed(1)}%</td>
    </tr>
    <tr>
      <td>🔴 Rojo</td>
      <td>${stats.byConfidence.red.races}</td>
      <td>${stats.byConfidence.red.winRate.toFixed(1)}%</td>
      <td style="color: #ff6b6b">${stats.byConfidence.red.roi.toFixed(1)}%</td>
    </tr>
  `;
}

// ===================================
// Backtest Functionality
// ===================================

async function runBacktest() {
  const button = document.getElementById('run-backtest');
  const resultsContainer = document.getElementById('backtest-results');
  const strategy = document.getElementById('strategy-select').value;
  const races = parseInt(document.getElementById('races-input').value);
  const bankroll = parseFloat(document.getElementById('bankroll-input').value);
  
  button.disabled = true;
  button.textContent = 'Ejecutando...';
  resultsContainer.classList.add('hidden');
  
  try {
    // Simulate backtest
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock results
    const results = {
      strategy: strategy,
      initialBankroll: bankroll,
      finalBankroll: bankroll * 1.125,
      totalRaces: races,
      wins: Math.floor(races * 0.32),
      losses: Math.floor(races * 0.68),
      roi: 12.5,
      maxDrawdown: -8.3,
      sharpeRatio: 1.45
    };
    
    displayBacktestResults(results);
    showToast('Backtest completado', 'success');
    
  } catch (error) {
    console.error('Error en backtest:', error);
    showToast('Error al ejecutar backtest', 'error');
  } finally {
    button.disabled = false;
    button.textContent = 'Ejecutar Backtest';
  }
}

function displayBacktestResults(results) {
  const container = document.getElementById('backtest-results');
  const profit = results.finalBankroll - results.initialBankroll;
  const profitColor = profit > 0 ? '#00d9a3' : '#ff6b6b';
  
  container.innerHTML = `
    <div class="info-card">
      <h3>📊 Resultados del Backtest</h3>
      <p><strong>Estrategia:</strong> ${results.strategy.replace(/_/g, ' ')}</p>
      <hr style="border-color: #2a3950; margin: 1rem 0;">
      
      <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; margin: 1rem 0;">
        <div>
          <small style="color: #a8b2d1">Bankroll Inicial</small>
          <div style="font-size: 1.25rem; font-weight: 600">$${results.initialBankroll.toFixed(2)}</div>
        </div>
        <div>
          <small style="color: #a8b2d1">Bankroll Final</small>
          <div style="font-size: 1.25rem; font-weight: 600; color: ${profitColor}">
            $${results.finalBankroll.toFixed(2)}
          </div>
        </div>
        <div>
          <small style="color: #a8b2d1">Profit/Loss</small>
          <div style="font-size: 1.25rem; font-weight: 600; color: ${profitColor}">
            ${profit > 0 ? '+' : ''}$${profit.toFixed(2)}
          </div>
        </div>
        <div>
          <small style="color: #a8b2d1">ROI</small>
          <div style="font-size: 1.25rem; font-weight: 600; color: ${profitColor}">
            ${profit > 0 ? '+' : ''}${results.roi.toFixed(2)}%
          </div>
        </div>
      </div>
      
      <hr style="border-color: #2a3950; margin: 1rem 0;">
      
      <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem;">
        <div>
          <small style="color: #a8b2d1">Total Carreras</small>
          <div style="font-weight: 600">${results.totalRaces}</div>
        </div>
        <div>
          <small style="color: #a8b2d1">Win Rate</small>
          <div style="font-weight: 600">${((results.wins/results.totalRaces)*100).toFixed(1)}%</div>
        </div>
        <div>
          <small style="color: #a8b2d1">Victorias</small>
          <div style="font-weight: 600; color: #00d9a3">${results.wins}</div>
        </div>
        <div>
          <small style="color: #a8b2d1">Derrotas</small>
          <div style="font-weight: 600; color: #ff6b6b">${results.losses}</div>
        </div>
        <div>
          <small style="color: #a8b2d1">Max Drawdown</small>
          <div style="font-weight: 600">${results.maxDrawdown.toFixed(1)}%</div>
        </div>
        <div>
          <small style="color: #a8b2d1">Sharpe Ratio</small>
          <div style="font-weight: 600">${results.sharpeRatio.toFixed(2)}</div>
        </div>
      </div>
    </div>
  `;
  
  container.classList.remove('hidden');
}

// ===================================
// Alerts Page
// ===================================

function updateAlertsPage() {
  const alertsList = document.getElementById('alerts-list');
  const { alerts } = App.data;
  
  if (!alerts || alerts.length === 0) {
    alertsList.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🔔</div>
        <p>No hay alertas recientes</p>
      </div>
    `;
    return;
  }
  
  alertsList.innerHTML = alerts.map(alert => `
    <div class="info-card">
      <strong>${alert.title}</strong>
      <p>${alert.message}</p>
      <small style="color: #a8b2d1">${alert.timestamp}</small>
    </div>
  `).join('');
}

// ===================================
// Settings Page
// ===================================

function updateSettingsPage() {
  // Calculate storage usage
  if ('storage' in navigator && 'estimate' in navigator.storage) {
    navigator.storage.estimate().then(estimate => {
      const usedMB = (estimate.usage / 1024 / 1024).toFixed(2);
      const quotaMB = (estimate.quota / 1024 / 1024).toFixed(2);
      document.getElementById('storage-used').textContent = `${usedMB} MB de ${quotaMB} MB`;
    });
  }
  
  // Update last update time
  const lastUpdate = localStorage.getItem('purasangre_last_update');
  if (lastUpdate) {
    document.getElementById('last-update').textContent = new Date(lastUpdate).toLocaleString();
  }
}

async function clearCache() {
  if (confirm('¿Estás seguro de que quieres limpiar el caché? Esto eliminará todos los datos guardados offline.')) {
    try {
      // Clear cache storage
      if ('caches' in window) {
        const cacheNames = await caches.keys();
        await Promise.all(cacheNames.map(name => caches.delete(name)));
      }
      
      // Clear localStorage
      localStorage.clear();
      
      showToast('Caché limpiado correctamente', 'success');
      
      // Reload app
      setTimeout(() => {
        window.location.reload();
      }, 1000);
      
    } catch (error) {
      console.error('Error al limpiar caché:', error);
      showToast('Error al limpiar caché', 'error');
    }
  }
}

function exportData() {
  const dataStr = JSON.stringify(App.data, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = `purasangre_data_${new Date().toISOString().split('T')[0]}.json`;
  link.click();
  
  URL.revokeObjectURL(url);
  showToast('Datos exportados', 'success');
}

// ===================================
// Data Sync
// ===================================

async function syncData() {
  const button = document.getElementById('sync-button');
  
  if (!App.isOnline) {
    showToast('Requiere conexión a internet', 'warning');
    return;
  }
  
  button.classList.add('syncing');
  
  try {
    // Simulate sync (replace with real API calls)
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    localStorage.setItem('purasangre_last_update', new Date().toISOString());
    
    showToast('Datos sincronizados', 'success');
    
  } catch (error) {
    console.error('Error al sincronizar:', error);
    showToast('Error al sincronizar datos', 'error');
  } finally {
    button.classList.remove('syncing');
  }
}

// ===================================
// Utility Functions
// ===================================

function formatDate(date) {
  return new Date(date).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

function formatCurrency(amount) {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
}

// Log app initialization
console.log('🏇 Purasangre Pro PWA - Version 1.0.0');
console.log('✅ JavaScript cargado correctamente');
