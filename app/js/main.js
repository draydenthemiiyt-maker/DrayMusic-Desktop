// © DraydenYT 2026

var isElectronApp = Boolean(window.api && window.api.platform);
var isNativeApp = Boolean(window.Capacitor && window.Capacitor.Plugins);
var isFullApp = isElectronApp || isNativeApp;
var systemThemeQuery = window.matchMedia('(prefers-color-scheme: dark)');
var suppressNextVolumeClick = false;
var volumeClickResetTimer = null;

function updateTouchHoverMode(event) {
    document.documentElement.classList.toggle('touch-input', event.pointerType === 'touch');
}

if ('PointerEvent' in window) {
    document.addEventListener('pointerdown', updateTouchHoverMode, true);
    document.addEventListener('pointermove', updateTouchHoverMode, true);
} else {
    document.addEventListener('touchstart', function () {
        document.documentElement.classList.add('touch-input');
    }, { capture: true, passive: true });
    document.addEventListener('mousemove', function () {
        document.documentElement.classList.remove('touch-input');
    }, true);
}

window.addEventListener('wheel', function (event) {
    if (event.ctrlKey) event.preventDefault();
}, { capture: true, passive: false });

function getColorModePreference() {
    if (!isFullApp) return 'system';
    try {
        var mode = localStorage.getItem('drayColorMode');
        return mode === 'light' || mode === 'dark' || mode === 'system' ? mode : 'dark';
    } catch (e) {
        return 'dark';
    }
}

function formatTrackTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) seconds = 0;
    seconds = Math.floor(seconds);
    var hours = Math.floor(seconds / 3600);
    var minutes = Math.floor((seconds % 3600) / 60);
    var remainingSeconds = seconds % 60;
    if (hours > 0) {
        return hours + ':' + String(minutes).padStart(2, '0') + ':' + String(remainingSeconds).padStart(2, '0');
    }
    return minutes + ':' + String(remainingSeconds).padStart(2, '0');
}

function updateTrackTimeLabels(currentTime, duration) {
    var current = formatTrackTime(currentTime);
    var total = formatTrackTime(duration);
    if (DOM.currentTimeLabel) DOM.currentTimeLabel.textContent = current;
    if (DOM.totalTimeLabel) DOM.totalTimeLabel.textContent = total;
    if (DOM.currentTimeNowPlayingLabel) DOM.currentTimeNowPlayingLabel.textContent = current;
    if (DOM.totalTimeNowPlayingLabel) DOM.totalTimeNowPlayingLabel.textContent = total;
}

function updateSystemThemeClass(event) {
    var mode = getColorModePreference();
    var isDark = mode === 'system' ? event.matches : mode === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.classList.toggle('light', !isDark);
    if (window.DraySystemBars) window.DraySystemBars.sync();
}

updateSystemThemeClass(systemThemeQuery);
if (systemThemeQuery.addEventListener) {
    systemThemeQuery.addEventListener('change', updateSystemThemeClass);
} else if (systemThemeQuery.addListener) {
    systemThemeQuery.addListener(updateSystemThemeClass);
}

var DOM = {
    audio: document.getElementById('audioElement'),
    songList: document.getElementById('songList'),
    homeContent: document.getElementById('homeContent'),
    searchInput: document.getElementById('searchInput'),
    seekBar: document.getElementById('seekBar'),
    btnPlayPause: document.getElementById('btnPlayPause'),
    btnNext: document.getElementById('btnNext'),
    btnPrev: document.getElementById('btnPrev'),
    btnLoop: document.getElementById('btnLoop'),
    currentTitle: document.getElementById('currentTitle'),
    currentArtist: document.getElementById('currentArtist'),
    currentArt: document.getElementById('currentArt'),
    speedSlider: document.getElementById('speedSlider'),
    speedLabel: document.getElementById('speedLabel'),
    preservePitch: document.getElementById('preservePitch'),
    drySlider: document.getElementById('drySlider'),
    wetSlider: document.getElementById('wetSlider'),
    favoritesContainer: document.getElementById('favoritesContainer'),
    playlistsContainer: document.getElementById('playlistsContainer'),
    btnCreatePlaylistPage: document.getElementById('btnCreatePlaylistPage'),
    pageContainer: document.getElementById('pageContainer'),
    appLayout: document.querySelector('.app-layout'),
    sidebarToggle: document.getElementById('sidebarToggle'),
    sidebarPlaylistList: document.getElementById('sidebarPlaylistList'),
    contextMenu: document.getElementById('contextMenu'),
    renamePlaylistMenu: document.getElementById('renamePlaylistMenu'),
    renamePlaylistInput: document.getElementById('renamePlaylistInput'),
    createPlaylistMenu: document.getElementById('createPlaylistMenu'),
    createPlaylistMenuInput: document.getElementById('createPlaylistMenuInput'),
    contextSongOptions: document.getElementById('contextSongOptions'),
    contextPlaylistOptions: document.getElementById('contextPlaylistOptions'),
    contextPlaylistSongOptions: document.getElementById('contextPlaylistSongOptions'),
    contextPlaylistItems: document.getElementById('contextPlaylistItems'),
    btnCreatePlaylist: document.getElementById('btnCreatePlaylist'),
    audioEffectsHeading: document.getElementById('audioEffectsHeading'),
    newPlaylistInput: document.getElementById('newPlaylistInput'),
    btnRenamePlaylist: document.getElementById('btnRenamePlaylist'),
    btnDeletePlaylist: document.getElementById('btnDeletePlaylist'),
    btnCancelRenamePlaylist: document.getElementById('btnCancelRenamePlaylist'),
    btnConfirmRenamePlaylist: document.getElementById('btnConfirmRenamePlaylist'),
    btnCancelCreatePlaylist: document.getElementById('btnCancelCreatePlaylist'),
    btnConfirmCreatePlaylist: document.getElementById('btnConfirmCreatePlaylist'),
    btnRemoveSongFromPlaylist: document.getElementById('btnRemoveSongFromPlaylist'),
    btnFavorite: document.getElementById('btnFavorite'),
    btnAddToPlaylist: document.getElementById('btnAddToPlaylist'),
    btnDownloadSong: document.getElementById('btnDownloadSong'),
    shareWithTimestamp: document.getElementById('shareWithTimestamp'),
    shareTimestampField: document.getElementById('shareTimestampField'),
    shareTimestampInput: document.getElementById('shareTimestampInput'),
    btnShareSong: document.getElementById('btnShareSong'),
    btnPlayInDesktop: document.getElementById('btnPlayInDesktop'),
    shareNotification: document.getElementById('shareNotification'),
    contextDesktopLaunchOptions: document.getElementById('contextDesktopLaunchOptions'),
    btnCloseDesktopLaunchNotice: document.getElementById('btnCloseDesktopLaunchNotice'),
    btnStop: document.getElementById('btnStop'),
    btnOverflowMenu: document.getElementById('btnOverflowMenu'),
    masterVolumeSlider: document.getElementById('masterVolumeSlider'),
    btnVolume: document.getElementById('btnVolume'),
    masterVolumePercent: document.getElementById('masterVolumePercent'),
    currentTimeLabel: document.getElementById('currentTimeLabel'),
    totalTimeLabel: document.getElementById('totalTimeLabel'),
    currentTimeNowPlayingLabel: document.getElementById('currentTimeNowPlayingLabel'),
    totalTimeNowPlayingLabel: document.getElementById('totalTimeNowPlayingLabel'),
    contextPlayerOptions: document.getElementById('contextPlayerOptions'),
    contextOverflowOptions: document.getElementById('contextOverflowOptions'),
    menuBtnShareSong: document.getElementById('menuBtnShareSong'),
    menuBtnAddToPlaylist: document.getElementById('menuBtnAddToPlaylist'),
    menuBtnPlayInDesktop: document.getElementById('menuBtnPlayInDesktop'),
    menuBtnStopPlayback: document.getElementById('menuBtnStopPlayback'),
    menuBtnDownloadSong: document.getElementById('menuBtnDownloadSong'),
    menuBtnVolume: document.getElementById('menuBtnVolume'),
    menuBtnLoop: document.getElementById('menuBtnLoop'),
    menuBtnEQ: document.getElementById('menuBtnEQ'),
    menuBtnStop: document.getElementById('menuBtnStop'),
    menuBtnFavorite: document.getElementById('menuBtnFavorite'),
    openNowPlaying: document.getElementById('openNowPlaying'),
    nowplayingPane: document.getElementById('nowplayingPane'),
    btnCloseNowPlaying: document.getElementById('btnCloseNowPlaying'),
    nowplayingArt: document.getElementById('nowplayingArt'),
    nowplayingTitle: document.getElementById('nowplayingTitle'),
    nowplayingArtist: document.getElementById('nowplayingArtist'),
    btnPrevNowPlaying: document.getElementById('btnPrevNowPlaying'),
    btnPlayPauseNowPlaying: document.getElementById('btnPlayPauseNowPlaying'),
    btnNextNowPlaying: document.getElementById('btnNextNowPlaying'),
    seekBarNowPlaying: document.getElementById('seekBarNowPlaying'),
    stereoWidthSlider: document.getElementById('stereoWidthSlider'),
    centerGainSlider: document.getElementById('centerGainSlider'),
    echoTimeSlider: document.getElementById('echoTimeSlider'),
    echoFeedbackSlider: document.getElementById('echoFeedbackSlider'),
    echoMixSlider: document.getElementById('echoMixSlider'),
    lyricsPane: document.getElementById('lyricsPane'),
    lyricsFab: document.getElementById('lyricsFab'),
    btnCloseLyrics: document.getElementById('btnCloseLyrics'),
    lyricsBody: document.getElementById('lyricsBody'),
    lyricsText: document.getElementById('lyricsText'),
    lyricsSong: document.getElementById('lyricsSong'),
    nowplayingArtBackground: document.getElementById('nowplayingArtBackground'),
    colorModeSelect: document.getElementById('colorModeSelect'),
    closeToTrayToggle: document.getElementById('closeToTrayToggle')
};

if (DOM.colorModeSelect) DOM.colorModeSelect.value = getColorModePreference();
if (DOM.closeToTrayToggle) {
    if (!isElectronApp) {
        var closeToTrayRow = DOM.closeToTrayToggle.closest('.settings-option-row');
        if (closeToTrayRow) closeToTrayRow.remove();
    }
    try {
        DOM.closeToTrayToggle.checked = localStorage.getItem('drayCloseToTray') !== 'false';
    } catch (e) {
        DOM.closeToTrayToggle.checked = true;
    }
    if (window.api && window.api.setCloseToTray) {
        window.api.setCloseToTray(DOM.closeToTrayToggle.checked);
    }
}
if (isNativeApp) {
    if (DOM.btnDownloadSong) DOM.btnDownloadSong.style.display = 'none';
    if (DOM.menuBtnDownloadSong) DOM.menuBtnDownloadSong.style.display = 'none';
}

window.audio = DOM.audio;

var allSongs = [];
var currentPlaylist = [];
var currentIndex = -1;
var pendingProtocolSongTitle = null;
var lastDiscordSongUrl = null;
var playbackRequested = false;
var isLooping = false;
var pendingSeekPercent = null;
var pendingSharedSongTimestamp = null;
var autoAdvanceNotificationSessionId = -1;
var mediaSessionHandlersRegistered = false;
var lastAndroidMediaUpdateAt = 0;
var trackSourceChanging = false;
var trackSourceChangeId = 0;
var artworkRequestId = 0;
var nextAudioPreloader = null;
var nextAudioPreloadUrl = '';
var nextArtworkPreloader = null;
var nextArtworkPreloadUrl = '';
var activeTargetSong = null;
var activeTargetPlaylist = null;
var desktopLaunchMenuTimeout = null;
var isWindowMinimized = false;
var HOME_PAGE_INDEX = 4;
var LISTENING_HISTORY_LIMIT = 100;
var listeningHistory = loadListeningHistory();
var playbackSessionId = 0;
var recordedPlaybackSessionId = -1;
var homeNeedsRefresh = true;
var lastRecommendationUrls = [];
var currentPage = HOME_PAGE_INDEX;
var pageTransitionTimeout = null;
var favoriteUrls = JSON.parse(localStorage.getItem('drayFavorites') || '[]');
var userPlaylists = isFullApp ? JSON.parse(localStorage.getItem('drayPlaylists') || '{}') : {};
var playlistOrder = [];
if (isFullApp) {
    try {
        var savedPlaylistOrder = JSON.parse(localStorage.getItem('drayPlaylistOrder') || '[]');
        if (Array.isArray(savedPlaylistOrder)) {
            playlistOrder = savedPlaylistOrder.filter(function (name) { return typeof name === 'string'; });
        }
    } catch (error) {
        console.error('Could not load playlist order:', error);
    }
}
var audioCtx = null;
var filters = [];
var reverbNode, dryGain, wetGain;
var splitterNode, mergerNode;
var midGainNode, sideGainNode;
var echoDelayNode, echoFeedbackNode, echoWetGainNode;
var analyser = null;
var offlineDB = null;
var offlineObjectUrls = Object.create(null);
var libraryLoadId = 0;
var internetAvailability = null;
var connectivityProbe = null;
var connectivityPlaybackSnapshot = null;
var MUSIC_CATALOG_URL = 'https://draydenthemiiyt-maker.github.io/draymusic.github.io/music.xml';
var lyricsAvailable = false;
var lyricsCollapsed = localStorage.getItem('drayLyricsCollapsed') === 'true';
var lyricsRequestId = 0;
var lyricsCache = {};
var lastMasterVolume = 1;
var isAudioMuted = false;
var isSpaceSpeedBoostActive = false;
var spacePressTimer = null;
var isSpaceKeyDown = false;
var spacePressBecameHold = false;

            var maxBtn = document.getElementById('max-btn');
            var windowApi = window.api;
            try {
                var savedVolumeValue = localStorage.getItem('drayMasterVolume');
                if (savedVolumeValue !== null && savedVolumeValue.trim() !== '') {
                    var savedVolume = Number(savedVolumeValue);
                    if (Number.isFinite(savedVolume) && savedVolume >= 0 && savedVolume <= 1) {
                        lastMasterVolume = savedVolume;
                    }
                }
                isAudioMuted = localStorage.getItem('drayAudioMuted') === 'true';
            } catch (e) {}
            if (DOM.audio) {
                DOM.audio.volume = lastMasterVolume;
                DOM.audio.muted = isAudioMuted;
            }
            if (DOM.masterVolumeSlider) DOM.masterVolumeSlider.value = String(lastMasterVolume);
            updateMasterVolumePercent();
            updateVolumeButton();
            updateTrayPlaybackState(!!(DOM.audio && !DOM.audio.paused));
            if (windowApi && windowApi.onMinimized) {
                windowApi.onMinimized(function () {
                    isWindowMinimized = true;
                    document.body.classList.add('performance-minimized');
                });
            }
            if (windowApi && windowApi.onRestored) {
                windowApi.onRestored(function () {
                    isWindowMinimized = false;
                    document.body.classList.remove('performance-minimized');
                });
            }
            if (windowApi && windowApi.onEnterFullscreen) {
                windowApi.onEnterFullscreen(function () {
                    document.documentElement.classList.add('macos-fullscreen');
                });
            }
            if (windowApi && windowApi.onLeaveFullscreen) {
                windowApi.onLeaveFullscreen(function () {
                    document.documentElement.classList.remove('macos-fullscreen');
                });
            }
            document.getElementById('min-btn').onclick = () => windowApi && windowApi.minimize();
            document.getElementById('max-btn').onclick = () => windowApi && windowApi.maximize();
            document.getElementById('close-btn').onclick = () => windowApi && windowApi.close();

            if (windowApi && windowApi.onMaximize) {
                windowApi.onMaximize(() => {
                    maxBtn.innerHTML = '&#xE923;';
                });
            }

            if (windowApi && windowApi.onUnmaximize) {
                windowApi.onUnmaximize(() => {
                    maxBtn.innerHTML = '&#xE922;';
                });
            }

window.addEventListener('online', function () {
    checkInternetAvailability(true);
});

window.addEventListener('offline', function () {
    if (connectivityProbe) {
        var activeProbe = connectivityProbe;
        connectivityProbe = null;
        activeProbe.abort();
    }
    setInternetAvailability(false);
});

function openOfflineDB(callback) {
    if (!('indexedDB' in window)) {
        console.error('Offline song storage is unavailable in this build.');
        if (callback) callback();
        return;
    }

    var req;
    var didCallback = false;
    function finishOpen() {
        if (didCallback) return;
        didCallback = true;
        if (callback) callback();
    }
    try {
        req = window.indexedDB.open('DrayMusicOffline', 1);
    } catch (error) {
        console.error('Could not open offline song storage:', error);
        finishOpen();
        return;
    }

    req.onupgradeneeded = function (e) {
        var db = e.target.result;
        if (!db.objectStoreNames.contains('songs')) {
            var store = db.createObjectStore('songs', { keyPath: 'url' });
            store.createIndex('favorite', 'favorite', { unique: false });
            store.createIndex('playlists', 'playlists', { unique: false });
        }
    };

    req.onsuccess = function (e) {
        offlineDB = e.target.result;
        finishOpen();
    };

    req.onerror = function () {
        console.error('Could not open offline song storage:', req.error);
        finishOpen();
    };
}

function getOfflineMembership(songUrl) {
    var playlists = Object.keys(userPlaylists || {}).filter(function (name) {
        return Array.isArray(userPlaylists[name]) && userPlaylists[name].indexOf(songUrl) !== -1;
    });
    var favorite = favoriteUrls.indexOf(songUrl) !== -1;
    return {
        favorite: favorite,
        playlists: playlists,
        needed: favorite || playlists.length > 0
    };
}

function findSongByUrl(songUrl) {
    for (var i = 0; i < allSongs.length; i++) {
        if (allSongs[i].url === songUrl) return allSongs[i];
    }
    for (var j = 0; j < currentPlaylist.length; j++) {
        if (currentPlaylist[j].url === songUrl) return currentPlaylist[j];
    }
    return null;
}

function readOfflineRecord(songUrl) {
    return new Promise(function (resolve, reject) {
        var request = offlineDB.transaction(['songs'], 'readonly').objectStore('songs').get(songUrl);
        request.onsuccess = function () { resolve(request.result || null); };
        request.onerror = function () { reject(request.error || new Error('Could not read the offline song record.')); };
    });
}

function readAllOfflineRecords() {
    return new Promise(function (resolve, reject) {
        var request = offlineDB.transaction(['songs'], 'readonly').objectStore('songs').getAll();
        request.onsuccess = function () { resolve(request.result || []); };
        request.onerror = function () { reject(request.error || new Error('Could not read offline songs.')); };
    });
}

function writeOfflineRecord(record, songUrl) {
    return new Promise(function (resolve, reject) {
        var transaction = offlineDB.transaction(['songs'], 'readwrite');
        var store = transaction.objectStore('songs');
        if (record) store.put(record);
        else store.delete(songUrl);
        transaction.oncomplete = resolve;
        transaction.onerror = function () {
            reject(transaction.error || new Error('Could not save offline song data.'));
        };
        transaction.onabort = function () {
            reject(transaction.error || new Error('Offline song storage transaction was aborted.'));
        };
    });
}

function isBundledArtwork(artworkUrl) {
    var value = String(artworkUrl || '').split(/[?#]/)[0].toLowerCase();
    return !value || value === 'placeholder.png' || value === 'assets/icon.png' ||
        /\/placeholder\.png$/.test(value) || /\/assets\/icon\.png$/.test(value);
}

function getSongArtworkUrl(song) {
    if (!song) return 'assets/icon.png';
    if (song.artBlobUrl) return song.artBlobUrl;
    if (!isOnline() && /^https?:\/\//i.test(song.art || '')) return 'assets/icon.png';
    return song.art || 'assets/icon.png';
}

function fetchOfflineBlob(url, description) {
    return fetch(url).then(function (response) {
        if (!response.ok) throw new Error(description + ' request failed: ' + response.status);
        return response.blob();
    }).catch(function (error) {
        console.error('Could not download ' + description + ' for offline use:', error);
        return null;
    });
}

function getOfflineObjectUrls(record) {
    var entry = offlineObjectUrls[record.url];
    if (!entry) {
        entry = {};
        offlineObjectUrls[record.url] = entry;
    }
    if (record.blob && !entry.audioUrl) {
        try {
            entry.audioUrl = URL.createObjectURL(record.blob);
        } catch (error) {
            console.error('Could not create a local audio URL:', error);
        }
    }
    var artworkSource = record.artBlobSource || record.art || '';
    var artUrl = '';
    if (record.artBlob && artworkSource === record.art && entry.artworkSource !== artworkSource) {
        if (entry.artUrl) URL.revokeObjectURL(entry.artUrl);
        try {
            entry.artUrl = URL.createObjectURL(record.artBlob);
            entry.artworkSource = artworkSource;
        } catch (error) {
            console.error('Could not create a local album-art URL:', error);
        }
    }
    if (record.artBlob && artworkSource === record.art) artUrl = entry.artUrl || '';
    return {
        audioUrl: entry.audioUrl || '',
        artUrl: artUrl
    };
}

function applyOfflineRecordToSong(song, record) {
    var urls = getOfflineObjectUrls(record);
    var changed = song.blobUrl !== (urls.audioUrl || '') || song.artBlobUrl !== (urls.artUrl || '');
    song.blobUrl = urls.audioUrl || '';
    song.artBlobUrl = urls.artUrl || '';
    return changed;
}

function updateCachedSongViews(songUrl, song) {
    var cards = document.querySelectorAll('.song-card[data-url]');
    for (var i = 0; i < cards.length; i++) {
        if (cards[i].getAttribute('data-url') !== songUrl) continue;
        var image = cards[i].querySelector('img');
        if (image) image.src = getSongArtworkUrl(song);
    }
    if (currentPlaylist[currentIndex] && currentPlaylist[currentIndex].url === songUrl) {
        updateTrackArtwork(song);
        updateMediaSession(song);
        updateAndroidMediaSession(song);
    }
    if (currentPage === HOME_PAGE_INDEX) renderHome();
    if (currentPage === 1) renderFavorites();
    if (currentPage === 2) renderPlaylists();
    var activePlaylistPage = getActivePlaylistPage();
    if (activePlaylistPage) renderPlaylistDetail(activePlaylistPage.getAttribute('data-playlist'));
}

function updateLoadedSongAssets(record) {
    var song = findSongByUrl(record.url);
    if (!song) return;
    if (applyOfflineRecordToSong(song, record)) updateCachedSongViews(record.url, song);
}

function removeOfflineSongFromLibrary(songUrl) {
    if (isOnline()) return;
    var activeSong = currentPlaylist[currentIndex];
    var activeUrl = activeSong && activeSong.url;
    allSongs = allSongs.filter(function (song) { return song.url !== songUrl; });
    currentPlaylist = currentPlaylist.filter(function (song) { return song.url !== songUrl; });

    if (activeUrl === songUrl) {
        DOM.audio.pause();
        DOM.audio.removeAttribute('src');
        DOM.audio.load();
        currentIndex = -1;
        playbackRequested = false;
        document.body.classList.add('no-song');
        setPlayerControlsDisabled(true);
        updateTrayPlaybackState(false);
        updatePlayPauseButtons();
        updateMediaSession(null);
        updateAndroidMediaSession(null);
    }

    renderList(currentPlaylist);
    if (activeUrl && activeUrl !== songUrl) {
        currentIndex = -1;
        for (var i = 0; i < currentPlaylist.length; i++) {
            if (currentPlaylist[i].url === activeUrl) {
                currentIndex = i;
                break;
            }
        }
    }
    renderFavorites();
    renderPlaylists();
    renderHome();
}

function syncSongOffline(songUrl) {
    if (!offlineDB || !songUrl) return Promise.resolve(false);

    return readOfflineRecord(songUrl).then(function (existingRecord) {
        var membership = getOfflineMembership(songUrl);
        if (!membership.needed) {
            return writeOfflineRecord(null, songUrl).then(function () {
                removeOfflineSongFromLibrary(songUrl);
                return false;
            });
        }

        var song = findSongByUrl(songUrl);
        if (!song && !existingRecord) {
            console.warn('Cannot cache a saved song until its catalogue details are available:', songUrl);
            return false;
        }

        var record = existingRecord || {};
        var existingArtwork = record.art;
        var existingArtworkSource = record.artBlobSource || existingArtwork;
        if (record.artBlob && !record.artBlobSource && existingArtwork) {
            record.artBlobSource = existingArtwork;
        }
        if (song) {
            record.title = song.title || 'Unknown Title';
            record.artist = song.artist || 'Unknown Artist';
            record.album = song.album || '';
            record.publisher = song.publisher || '';
            record.art = song.art || 'assets/icon.png';
            record.copyrighted = song.copyrighted || '';
            record.lyrics = song.lyrics || '';
        }
        record.url = songUrl;
        record.favorite = membership.favorite;
        record.playlists = membership.playlists;
        delete record.playbackCache;

        return writeOfflineRecord(record).then(function () {
            var artUrl = record.art || '';
            var needsArtwork = !isBundledArtwork(artUrl) &&
                (!record.artBlob || existingArtworkSource !== artUrl);
            var needsAudio = !record.blob;
            if (!isOnline() || (!needsAudio && !needsArtwork)) {
                if (record.blob) updateLoadedSongAssets(record);
                return !!record.blob;
            }

            var audioPromise = needsAudio
                ? fetchOfflineBlob(songUrl, 'song')
                : Promise.resolve(record.blob);
            var artworkPromise = needsArtwork
                ? fetchOfflineBlob(artUrl, 'album art')
                : Promise.resolve(record.artBlob || null);

            return Promise.all([audioPromise, artworkPromise]).then(function (blobs) {
                var latestMembership = getOfflineMembership(songUrl);
                if (!latestMembership.needed) {
                    return writeOfflineRecord(null, songUrl).then(function () {
                        removeOfflineSongFromLibrary(songUrl);
                        return false;
                    });
                }

                var latestSong = findSongByUrl(songUrl) || song;
                if (latestSong) {
                    record.title = latestSong.title || record.title || 'Unknown Title';
                    record.artist = latestSong.artist || record.artist || 'Unknown Artist';
                    record.album = latestSong.album || record.album || '';
                    record.publisher = latestSong.publisher || record.publisher || '';
                    record.art = latestSong.art || record.art || 'assets/icon.png';
                    record.copyrighted = latestSong.copyrighted || '';
                    record.lyrics = latestSong.lyrics || '';
                }
                record.favorite = latestMembership.favorite;
                record.playlists = latestMembership.playlists;
                if (blobs[0]) record.blob = blobs[0];
                if (needsArtwork && blobs[1]) {
                    record.artBlob = blobs[1];
                    record.artBlobSource = record.art;
                } else if (needsArtwork) {
                    delete record.artBlob;
                    delete record.artBlobSource;
                } else if (isBundledArtwork(record.art)) {
                    delete record.artBlob;
                    delete record.artBlobSource;
                }

                return writeOfflineRecord(record).then(function () {
                    if (record.blob) updateLoadedSongAssets(record);
                    return !!record.blob;
                });
            });
        });
    }).catch(function (error) {
        console.error('Could not synchronize saved song for offline use:', songUrl, error);
        return false;
    });
}

function syncAllSavedSongsOffline() {
    if (!offlineDB || !isOnline()) return Promise.resolve();
    return readAllOfflineRecords().then(function (records) {
        var urls = [];
        function addUrl(url) {
            if (url && urls.indexOf(url) === -1) urls.push(url);
        }
        records.forEach(function (record) { addUrl(record.url); });
        favoriteUrls.forEach(addUrl);
        Object.keys(userPlaylists || {}).forEach(function (name) {
            (userPlaylists[name] || []).forEach(addUrl);
        });

        var syncNext = Promise.resolve();
        urls.forEach(function (url) {
            syncNext = syncNext.then(function () { return syncSongOffline(url); });
        });
        return syncNext;
    }).catch(function (error) {
        console.error('Could not synchronize offline songs:', error);
    });
}

function loadOfflineSongs(callback) {
    if (!offlineDB) {
        if (callback) callback([]);
        return;
    }

    readAllOfflineRecords().then(function (records) {
        var songs = [];
        records.forEach(function (record) {
            if (!record.blob || !getOfflineMembership(record.url).needed) return;
            var song = {
                title: record.title || 'Unknown Title',
                artist: record.artist || 'Unknown Artist',
                album: record.album || '',
                publisher: record.publisher || '',
                url: record.url,
                art: record.art || 'assets/icon.png',
                copyrighted: record.copyrighted || '',
                lyrics: record.lyrics || ''
            };
            applyOfflineRecordToSong(song, record);
            if (song.blobUrl) songs.push(song);
        });
        if (callback) callback(songs);
    }).catch(function (error) {
        console.error('Could not load saved offline songs:', error);
        if (callback) callback([]);
    });
}

function updateActiveSongDisplay(song) {
    document.body.classList.remove('no-song');
    setPlayerControlsDisabled(false);
    if (DOM.btnStop) DOM.btnStop.disabled = false;
    if (DOM.currentTitle) DOM.currentTitle.textContent = song.title;
    if (DOM.currentArtist) DOM.currentArtist.textContent = song.artist;
    if (DOM.nowplayingTitle) DOM.nowplayingTitle.textContent = song.title;
    if (DOM.nowplayingArtist) DOM.nowplayingArtist.textContent = song.artist;
    if (DOM.btnFavorite) {
        DOM.btnFavorite.disabled = false;
        var isFavorite = favoriteUrls.indexOf(song.url) !== -1;
        DOM.btnFavorite.classList.toggle('fav-active', isFavorite);
        if (DOM.menuBtnFavorite) DOM.menuBtnFavorite.classList.toggle('fav-active', isFavorite);
    }
    if (DOM.btnAddToPlaylist) DOM.btnAddToPlaylist.disabled = false;
    updateDownloadButton(song);
    updateTrackArtwork(song);
    updateMediaSession(song);
    updateAndroidMediaSession(song);
    updatePlayPauseButtons();
    updateTrackTimeLabels(DOM.audio.currentTime, DOM.audio.duration);
}

function preserveAudioSource(song) {
    if (!DOM.audio) return;
    var source = song.blobUrl || song.url;
    if (!source) return;

    var targetUrl = new URL(source, document.baseURI).href;
    if (DOM.audio.src === targetUrl) return;

    var snapshot = connectivityPlaybackSnapshot &&
        connectivityPlaybackSnapshot.url === song.url
        ? connectivityPlaybackSnapshot
        : null;
    var position = snapshot ? snapshot.currentTime : DOM.audio.currentTime;
    var shouldResume = snapshot
        ? snapshot.wasPlaying
        : playbackRequested && !DOM.audio.paused;
    var sourceChangeId = ++trackSourceChangeId;
    trackSourceChanging = true;

    if (shouldResume) playbackRequested = true;
    function restorePosition() {
        DOM.audio.removeEventListener('loadedmetadata', restorePosition);
        if (DOM.audio.src !== targetUrl) return;
        if (Number.isFinite(position)) {
            DOM.audio.currentTime = Number.isFinite(DOM.audio.duration)
                ? Math.min(position, DOM.audio.duration)
                : position;
        }
        if (shouldResume && playbackRequested) safePlay(DOM.audio);
    }

    DOM.audio.addEventListener('loadedmetadata', restorePosition);
    DOM.audio.src = source;
    DOM.audio.load();
    setTimeout(function () {
        if (sourceChangeId === trackSourceChangeId) trackSourceChanging = false;
    }, 1500);
}

function replaceSongLibrary(songs) {
    var activeSong = currentPlaylist[currentIndex] || null;
    var activeUrl = activeSong && activeSong.url;
    allSongs = songs;
    currentPlaylist = allSongs.slice(0);

    if (!activeUrl) {
        restoreLastPlayedSong();
    } else {
        var activeIndex = -1;
        for (var i = 0; i < currentPlaylist.length; i++) {
            if (currentPlaylist[i].url === activeUrl) {
                activeIndex = i;
                break;
            }
        }

        if (activeIndex === -1 && isOnline()) {
            currentPlaylist.push(activeSong);
            activeIndex = currentPlaylist.length - 1;
        }
        if (activeIndex === -1) {
            stopCurrentSong();
        } else {
            currentIndex = activeIndex;
            preserveAudioSource(currentPlaylist[currentIndex]);
            updateActiveSongDisplay(currentPlaylist[currentIndex]);
        }
    }

    connectivityPlaybackSnapshot = null;
    renderList(currentPlaylist);
    renderPlaylists();
    renderHome();
}

function loadOfflineLibrary() {
    var requestId = ++libraryLoadId;
    loadOfflineSongs(function (songs) {
        if (requestId !== libraryLoadId) return;
        replaceSongLibrary(songs);
    });
}

function hydrateOnlineSongs(songs, callback) {
    loadOfflineSongs(function (cachedSongs) {
        var cacheByUrl = Object.create(null);
        cachedSongs.forEach(function (song) { cacheByUrl[song.url] = song; });
        var hydrated = songs.map(function (song) {
            var cached = cacheByUrl[song.url];
            if (cached) {
                song.blobUrl = cached.blobUrl;
                song.artBlobUrl = cached.artBlobUrl;
                delete cacheByUrl[song.url];
            }
            return song;
        });
        Object.keys(cacheByUrl).forEach(function (url) {
            hydrated.push(cacheByUrl[url]);
        });
        callback(hydrated);
    });
}

function isWidgetApp() {
    return document.body.className.indexOf('widgetapp') !== -1;
}

function escapeHTML(str) {
    return String(str || '').replace(/[&"<>\']/g, function (m) {
        return ({ '&': '&amp;', '"': '&quot;', '<': '&lt;', '>': '&gt;', "'": '&#39;' })[m];
    });
}

function clampPercent(p) {
    return Math.max(0, Math.min(100, Number(p) || 0));
}

function updateRangeFill(range) {
    if (!range) return;
    var min = Number(range.min) || 0;
    var max = Number(range.max);
    var value = Number(range.value);
    var progress = max > min && Number.isFinite(value)
        ? clampPercent(((value - min) / (max - min)) * 100)
        : 0;
    range.style.setProperty('--range-progress', progress + '%');
}

function updateAllRangeFills() {
    var sliders = document.querySelectorAll('input[type="range"]');
    for (var i = 0; i < sliders.length; i++) updateRangeFill(sliders[i]);
}

function saveFavorites() {
    localStorage.setItem('drayFavorites', JSON.stringify(favoriteUrls));
}

function loadListeningHistory() {
    try {
        var savedHistory = JSON.parse(localStorage.getItem('drayListeningHistory') || '[]');
        if (!Array.isArray(savedHistory)) return [];
        return savedHistory.filter(function (entry) {
            return entry && typeof entry.url === 'string' && Number.isFinite(entry.playedAt);
        }).slice(-LISTENING_HISTORY_LIMIT);
    } catch (error) {
        console.error('Could not load listening history:', error);
        return [];
    }
}

function saveListeningHistory() {
    try {
        localStorage.setItem('drayListeningHistory', JSON.stringify(listeningHistory));
    } catch (error) {
        console.error('Could not save listening history:', error);
    }
}

function savePlaylists() {
    if (!isFullApp) return;
    localStorage.setItem('drayPlaylists', JSON.stringify(userPlaylists));
    savePlaylistOrder();
}

function getOrderedPlaylistNames() {
    var currentNames = Object.keys(userPlaylists);
    var orderedNames = playlistOrder.filter(function (name, index) {
        return currentNames.indexOf(name) !== -1 && playlistOrder.indexOf(name) === index;
    });
    var unlistedNames = currentNames.filter(function (name) {
        return orderedNames.indexOf(name) === -1;
    });
    unlistedNames.sort(compareAlphabetically);
    playlistOrder = orderedNames.concat(unlistedNames);
    return playlistOrder.slice();
}

function savePlaylistOrder() {
    playlistOrder = getOrderedPlaylistNames();
    localStorage.setItem('drayPlaylistOrder', JSON.stringify(playlistOrder));
}

function savePlaylistOrderFromContainer(container, selector) {
    var renderedItems = container.querySelectorAll(selector);
    var renderedOrder = [];
    for (var i = 0; i < renderedItems.length; i++) {
        renderedOrder.push(renderedItems[i].getAttribute('data-name'));
    }

    var currentOrder = getOrderedPlaylistNames();
    if (renderedOrder.length !== currentOrder.length ||
        currentOrder.some(function (name) { return renderedOrder.indexOf(name) === -1; })) return;

    playlistOrder = renderedOrder;
    savePlaylistOrder();
    renderPlaylists();
}

function bindPlaylistDragAndDrop(container, selector, direction) {
    if (container.dataset.playlistDragBound === 'true') return;
    container.dataset.playlistDragBound = 'true';

    var dragState = null;
    var suppressClick = false;
    var clickResetTimer = null;
    var shiftAnimations = new WeakMap();
    var prefersReducedMotion = window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function captureShiftPositions(excludedItem) {
        if (prefersReducedMotion) return [];
        var items = container.querySelectorAll(selector);
        var positions = [];
        for (var i = 0; i < items.length; i++) {
            var item = items[i];
            if (item === excludedItem) continue;
            var animation = shiftAnimations.get(item);
            if (animation && animation.playState !== 'finished') animation.cancel();
            var rect = item.getBoundingClientRect();
            positions.push({ item: item, left: rect.left, top: rect.top });
        }
        return positions;
    }

    function animateShift(positions) {
        for (var i = 0; i < positions.length; i++) {
            var position = positions[i];
            if (!position.item.isConnected || typeof position.item.animate !== 'function') continue;
            var rect = position.item.getBoundingClientRect();
            var deltaX = position.left - rect.left;
            var deltaY = position.top - rect.top;
            if (Math.abs(deltaX) < 1 && Math.abs(deltaY) < 1) continue;
            var animation = position.item.animate([
                { transform: 'translate(' + deltaX + 'px, ' + deltaY + 'px)' },
                { transform: 'translate(0, 0)' }
            ], { duration: 160, easing: 'ease-out' });
            shiftAnimations.set(position.item, animation);
        }
    }

    function clearDragState() {
        if (!dragState) return;
        dragState.sourceItem.classList.remove('playlist-dragging');
        if (dragState.targetItem) dragState.targetItem.classList.remove('playlist-drop-target');
        if (dragState.sourceItem.hasPointerCapture &&
            dragState.sourceItem.hasPointerCapture(dragState.pointerId)) {
            dragState.sourceItem.releasePointerCapture(dragState.pointerId);
        }
        dragState = null;
    }

    function finishDrag(event, shouldReorder) {
        if (!dragState || dragState.pointerId !== event.pointerId) return;
        var state = dragState;
        var wasDragging = state.dragging;
        var wasMoved = state.moved;
        clearDragState();
        if (wasDragging && shouldReorder) {
            suppressClick = true;
            clickResetTimer = setTimeout(function () {
                suppressClick = false;
                clickResetTimer = null;
            }, 0);
        }
        if (shouldReorder && wasMoved) savePlaylistOrderFromContainer(container, selector);
        else if (wasMoved) renderPlaylists();
    }

    function cancelDrag() {
        var wasMoved = dragState && dragState.moved;
        clearDragState();
        if (wasMoved) renderPlaylists();
    }

    container.addEventListener('pointerdown', function (event) {
        if (event.button !== 0) return;
        var item = event.target.closest ? event.target.closest(selector) : null;
        if (!item || !container.contains(item)) return;
        dragState = {
            sourceItem: item,
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            dragging: false,
            targetItem: null,
            moved: false
        };
    });

    document.addEventListener('pointermove', function (event) {
        if (!dragState || dragState.pointerId !== event.pointerId) return;
        var deltaX = event.clientX - dragState.startX;
        var deltaY = event.clientY - dragState.startY;
        if (!dragState.dragging && Math.sqrt(deltaX * deltaX + deltaY * deltaY) < 6) return;

        if (!dragState.dragging) {
            dragState.dragging = true;
            dragState.sourceItem.classList.add('playlist-dragging');
            if (dragState.sourceItem.setPointerCapture) {
                dragState.sourceItem.setPointerCapture(event.pointerId);
            }
        }
        event.preventDefault();

        var target = document.elementFromPoint(event.clientX, event.clientY);
        var targetItem = target && target.closest ? target.closest(selector) : null;
        if (!targetItem || !container.contains(targetItem)) targetItem = null;
        if (dragState.targetItem && dragState.targetItem !== targetItem) {
            dragState.targetItem.classList.remove('playlist-drop-target');
        }
        dragState.targetItem = targetItem && targetItem !== dragState.sourceItem ? targetItem : null;
        if (dragState.targetItem) {
            var targetRect = dragState.targetItem.getBoundingClientRect();
            var afterTarget;
            if (direction === 'vertical') {
                afterTarget = event.clientY >= targetRect.top + targetRect.height / 2;
            } else {
                var sourceRect = dragState.sourceItem.getBoundingClientRect();
                var isSameRow = Math.abs(sourceRect.top - targetRect.top) < targetRect.height / 2;
                afterTarget = isSameRow
                    ? event.clientX >= targetRect.left + targetRect.width / 2
                    : event.clientY >= targetRect.top + targetRect.height / 2;
            }
            dragState.targetItem.classList.add('playlist-drop-target');
            if (afterTarget && dragState.targetItem.nextElementSibling !== dragState.sourceItem) {
                var positions = captureShiftPositions(dragState.sourceItem);
                container.insertBefore(dragState.sourceItem, dragState.targetItem.nextElementSibling);
                animateShift(positions);
                dragState.moved = true;
            } else if (!afterTarget && dragState.sourceItem.nextElementSibling !== dragState.targetItem) {
                var positions = captureShiftPositions(dragState.sourceItem);
                container.insertBefore(dragState.sourceItem, dragState.targetItem);
                animateShift(positions);
                dragState.moved = true;
            }
        }
    });

    document.addEventListener('pointerup', function (event) {
        finishDrag(event, true);
    });
    document.addEventListener('pointercancel', function (event) {
        finishDrag(event, false);
    });
    window.addEventListener('blur', cancelDrag);
    container.addEventListener('click', function (event) {
        if (!suppressClick) return;
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();
        if (clickResetTimer !== null) clearTimeout(clickResetTimer);
        clickResetTimer = null;
        suppressClick = false;
    }, true);
}

function getAudioSettingsControls() {
    return document.querySelectorAll('#equalizerPage input[type="range"], #equalizerPage input[type="checkbox"]');
}

function saveAudioSettings() {
    if (!isFullApp) return;
    var settings = {};
    var controls = getAudioSettingsControls();
    for (var i = 0; i < controls.length; i++) {
        settings[controls[i].id] = controls[i].type === 'checkbox' ? controls[i].checked : controls[i].value;
    }
    localStorage.setItem('drayAudioSettings', JSON.stringify(settings));
}

function updateAudioSettingsLabels() {
    var labels = [
        ['speedLabel', function (value) { return Number(value).toFixed(2) + 'x'; }],
        ['stereoWidthLabel', function (value) { return Number(value).toFixed(2); }],
        ['centerGainLabel', function (value) { return Number(value).toFixed(2); }],
        ['echoTimeLabel', function (value) { return Number(value).toFixed(2) + 's'; }],
        ['echoFeedbackLabel', function (value) { return Number(value).toFixed(2); }],
        ['echoMixLabel', function (value) { return Number(value).toFixed(2); }]
    ];
    for (var i = 0; i < labels.length; i++) {
        var input = document.getElementById(labels[i][0].replace('Label', 'Slider'));
        var label = document.getElementById(labels[i][0]);
        if (input && label) label.textContent = labels[i][1](input.value);
    }
    updateSliderPercentages();
}

function updateSliderPercentages() {
    var sliders = document.querySelectorAll('#equalizerPage input[type="range"]');
    for (var i = 0; i < sliders.length; i++) {
        var slider = sliders[i];
        var percentLabel = document.getElementById(
            slider.id.indexOf('eqSlider') === 0
                ? 'eqPercent' + slider.id.slice('eqSlider'.length)
                : slider.id.replace(/Slider$/, 'Percent')
        );
        if (!percentLabel) continue;

        var min = Number(slider.min) || 0;
        var max = Number(slider.max);
        var range = max - min;
        var percent = range > 0 ? ((Number(slider.value) - min) / range) * 100 : 0;
        percentLabel.textContent = Math.round(Math.max(0, Math.min(100, percent))) + '%';
    }
}

function getAudioEffectControls() {
    return document.querySelectorAll(
        '#equalizerPage .eq-slider, #speedSlider, #preservePitch, #drySlider, #wetSlider, ' +
        '#stereoWidthSlider, #centerGainSlider, #echoTimeSlider, #echoFeedbackSlider, #echoMixSlider'
    );
}

function resetAudioEffects() {
    var controls = getAudioEffectControls();
    for (var i = 0; i < controls.length; i++) {
        if (controls[i].type === 'checkbox') controls[i].checked = controls[i].defaultChecked;
        else controls[i].value = controls[i].defaultValue;
    }
    updateAllRangeFills();
    updateAudioSettingsLabels();
    applyAudioSettingsToNodes();
    saveAudioSettings();
}

function restoreAudioSettings() {
    if (!isFullApp) {
        updateAudioSettingsLabels();
        return;
    }
    var settings;
    try {
        settings = JSON.parse(localStorage.getItem('drayAudioSettings') || '{}');
    } catch (e) {
        settings = {};
    }
    var controls = getAudioSettingsControls();
    for (var i = 0; i < controls.length; i++) {
        if (!Object.prototype.hasOwnProperty.call(settings, controls[i].id)) continue;
        if (controls[i].type === 'checkbox') controls[i].checked = Boolean(settings[controls[i].id]);
        else controls[i].value = settings[controls[i].id];
    }
    updateAudioSettingsLabels();
}

function applyAudioSettingsToNodes() {
    updatePlayback();
    for (var i = 0; i < filters.length; i++) {
        var slider = document.getElementById('eqSlider' + i);
        if (slider) filters[i].gain.value = parseFloat(slider.value);
    }
    if (dryGain && DOM.drySlider) dryGain.gain.value = parseFloat(DOM.drySlider.value);
    if (wetGain && DOM.wetSlider) wetGain.gain.value = parseFloat(DOM.wetSlider.value);
    if (sideGainNode && DOM.stereoWidthSlider) sideGainNode.gain.value = parseFloat(DOM.stereoWidthSlider.value);
    if (midGainNode && DOM.centerGainSlider) midGainNode.gain.value = parseFloat(DOM.centerGainSlider.value);
    if (echoDelayNode && DOM.echoTimeSlider) echoDelayNode.delayTime.value = parseFloat(DOM.echoTimeSlider.value);
    if (echoFeedbackNode && DOM.echoFeedbackSlider) echoFeedbackNode.gain.value = parseFloat(DOM.echoFeedbackSlider.value);
    if (echoWetGainNode && DOM.echoMixSlider) echoWetGainNode.gain.value = parseFloat(DOM.echoMixSlider.value);
}

function restoreSidebarState() {
    if (!DOM.appLayout) return;
    var isSmallScreen = window.matchMedia && window.matchMedia('(max-width: 1024px)').matches;
    var isCollapsed = isSmallScreen || localStorage.getItem('draySidebarCollapsed') === 'true';
    DOM.appLayout.classList.toggle('sidebar-collapsed', isCollapsed);
    if (DOM.sidebarToggle) {
        DOM.sidebarToggle.hidden = !!isSmallScreen;
        var label = isCollapsed ? 'Expand sidebar' : 'Collapse sidebar';
        DOM.sidebarToggle.setAttribute('aria-label', label);
        DOM.sidebarToggle.title = label;
        var icon = DOM.sidebarToggle.querySelector('.material-symbols-rounded');
        if (icon) icon.textContent = isCollapsed ? 'left_panel_open' : 'left_panel_close';
    }
}

function restoreLastPlayedSong() {
    if (pendingProtocolSongTitle) {
        var protocolSongTitle = pendingProtocolSongTitle;
        pendingProtocolSongTitle = null;
        if (playSongByTitle(protocolSongTitle)) return;
    }

    if (playSongFromShareHash()) return;

    var lastUrl = localStorage.getItem('drayLastSongUrl');
    if (!lastUrl) return;
    for (var i = 0; i < currentPlaylist.length; i++) {
        if (currentPlaylist[i].url === lastUrl) {
            playSong(i, false);
            return;
        }
    }
}

function playSongByTitle(title) {
    var normalizedTitle = String(title || '').trim().toLocaleLowerCase();
    if (!normalizedTitle) return false;

    for (var i = 0; i < currentPlaylist.length; i++) {
        if (currentPlaylist[i].url && String(currentPlaylist[i].title || '').trim().toLocaleLowerCase() === normalizedTitle) {
            playSong(i);
            return true;
        }
    }
    return false;
}

if (window.api && window.api.onProtocolSong) {
    window.api.onProtocolSong(function (title) {
        pendingProtocolSongTitle = title;
        if (playSongByTitle(title)) pendingProtocolSongTitle = null;
    });
}

function safePlay(audioElement) {
    if (!audioElement) return;
    var playPromise = audioElement.play();
    if (playPromise !== undefined && typeof playPromise['catch'] === 'function') {
        playPromise['catch'](function (err) {
            console.warn('Playback failed or blocked by browser:', err);
        });
    }
}

function updatePlayPauseButtons() {
    var iconName = DOM.audio && !DOM.audio.paused ? 'pause' : 'play_arrow';
    var iconHTML = '<span class="material-symbols-rounded">' + iconName + '</span>';
    if (DOM.btnPlayPause) DOM.btnPlayPause.innerHTML = iconHTML;
    if (DOM.btnPlayPauseNowPlaying) DOM.btnPlayPauseNowPlaying.innerHTML = iconHTML;
}

function updateTrayPlaybackState(isPlaying) {
    if (!windowApi || !windowApi.updatePlaybackState) return;
    var song = currentPlaylist[currentIndex];
    windowApi.updatePlaybackState({
        isPlaying: isPlaying,
        hasSong: !!song,
        title: song && song.title ? song.title : ''
    });
}

function updateVolumeButton() {
    if (!DOM.btnVolume) return;
    var volumeControl = document.getElementById('volumeControl');
    if (volumeControl) volumeControl.classList.toggle('is-muted', isAudioMuted);
    var icon = isAudioMuted ? 'volume_off' :
        (lastMasterVolume < 0.5 ? 'volume_down' : 'volume_up');
    var label = isAudioMuted ? 'Unmute' : 'Mute';
    var iconElement = DOM.btnVolume.querySelector('.material-symbols-rounded');
    if (iconElement) iconElement.textContent = icon;
    DOM.btnVolume.setAttribute('aria-label', label);
    DOM.btnVolume.title = label;
    if (DOM.menuBtnVolume) {
        var menuIconElement = DOM.menuBtnVolume.querySelector('.material-symbols-rounded');
        var menuLabel = DOM.menuBtnVolume.querySelector('#menuBtnVolumeLabel');
        if (menuIconElement) menuIconElement.textContent = icon;
        if (menuLabel) menuLabel.textContent = label;
        DOM.menuBtnVolume.setAttribute('aria-label', label);
        DOM.menuBtnVolume.title = label;
    }
}

function updateMasterVolumePercent() {
    if (DOM.masterVolumePercent) {
        DOM.masterVolumePercent.textContent = Math.round(lastMasterVolume * 100) + '%';
    }
}

function setAudioMuted(muted) {
    isAudioMuted = muted;
    if (DOM.audio) DOM.audio.muted = muted;
    try {
        localStorage.setItem('drayAudioMuted', String(muted));
    } catch (e) {}
    updateVolumeButton();
    updateTrayPlaybackState(!!(DOM.audio && !DOM.audio.paused));
}

function pauseAudio() {
    if (!DOM.audio) return;
    playbackRequested = false;
    trackSourceChanging = false;
    DOM.audio.pause();
    updateTrayPlaybackState(false);
}

function setPlayerControlsDisabled(disabled) {
    var controls = document.querySelectorAll(
        '.player-main button, .player-main input[type="range"], ' +
        '.player-right button, .player-right input[type="range"]'
    );
    for (var i = 0; i < controls.length; i++) controls[i].disabled = disabled;
    if (DOM.shareWithTimestamp) DOM.shareWithTimestamp.disabled = disabled;
    if (DOM.shareTimestampInput) {
        DOM.shareTimestampInput.disabled = disabled || !DOM.shareWithTimestamp.checked;
    }
}

function playSongFromShareHash() {
    var match = window.location.hash.match(/^#{1,2}song\+(.+?)(?:&t=(\d+(?:\.\d+)?))?$/i);
    if (!match) return false;

    var title;
    try {
        title = decodeURIComponent(match[1]);
    } catch (error) {
        console.error('Could not decode shared song link:', error);
        return false;
    }

    var timestamp = match[2] === undefined ? null : Number(match[2]);
    var normalizedTitle = title.trim().toLocaleLowerCase();
    for (var i = 0; i < currentPlaylist.length; i++) {
        if (currentPlaylist[i].url && String(currentPlaylist[i].title || '').trim().toLocaleLowerCase() === normalizedTitle) {
            playSong(i, undefined, timestamp);
            return true;
        }
    }
    return false;
}

function stopCurrentSong() {
    if (!DOM.audio) return;

    playbackRequested = false;
    trackSourceChanging = false;
    trackSourceChangeId++;
    DOM.audio.pause();
    if (Number.isFinite(DOM.audio.duration)) DOM.audio.currentTime = 0;
    currentIndex = -1;
    document.body.classList.add('no-song');
    setPlayerControlsDisabled(true);
    if (DOM.currentTitle) DOM.currentTitle.textContent = 'Not Playing';
    if (DOM.currentArtist) DOM.currentArtist.textContent = 'Select a song';
    if (DOM.nowplayingTitle) DOM.nowplayingTitle.textContent = 'Not Playing';
    if (DOM.nowplayingArtist) DOM.nowplayingArtist.textContent = 'Select a song';
    if (DOM.btnFavorite) DOM.btnFavorite.disabled = true;
    if (DOM.btnAddToPlaylist) DOM.btnAddToPlaylist.disabled = true;
    if (DOM.btnDownloadSong) DOM.btnDownloadSong.disabled = true;
    if (DOM.btnShareSong) DOM.btnShareSong.disabled = true;
    if (DOM.btnPlayInDesktop) DOM.btnPlayInDesktop.disabled = true;
    if (DOM.btnStop) DOM.btnStop.disabled = true;
    if (DOM.currentArt) DOM.currentArt.src = 'assets/icon.png';
    if (DOM.nowplayingArt) DOM.nowplayingArt.src = 'assets/icon.png';
    if (DOM.nowplayingArtBackground) DOM.nowplayingArtBackground.src = 'assets/icon.png';
    if (DOM.seekBar) {
        DOM.seekBar.value = 0;
        updateRangeFill(DOM.seekBar);
    }
    if (DOM.seekBarNowPlaying) {
        DOM.seekBarNowPlaying.max = 0;
        DOM.seekBarNowPlaying.value = 0;
        updateRangeFill(DOM.seekBarNowPlaying);
    }
    try {
        localStorage.removeItem('drayLastSongUrl');
    } catch (e) {}
    if (DOM.nowplayingPane && DOM.nowplayingPane.classList.contains('open')) {
        DOM.nowplayingPane.classList.remove('open');
        if (document.fullscreenElement && document.exitFullscreen) {
            document.exitFullscreen().catch(console.error);
        }
    }
    updatePlayPauseButtons();
    updateTrackTimeLabels(0, 0);
    updateMediaSession(null);
    updateDiscordRPCForBrowsing();
    updateTrayPlaybackState(false);
}

function updateSeekUI(percent) {
    var p = clampPercent(percent);
    if (DOM.seekBar) {
        DOM.seekBar.value = p;
        updateRangeFill(DOM.seekBar);
    }
    if (DOM.progressFill) DOM.progressFill.style.width = p + '%';
}

function applySeekToAudio(percent) {
    if (!DOM.audio) return;
    var p = clampPercent(percent);

    if (!DOM.audio.duration || !isFinite(DOM.audio.duration)) {
        pendingSeekPercent = p;
        return;
    }

    var time = (p / 100) * DOM.audio.duration;

    if (typeof DOM.audio.fastSeek === 'function') {
        try { DOM.audio.fastSeek(time); }
        catch (e) { DOM.audio.currentTime = time; }
    } else {
        DOM.audio.currentTime = time;
    }
    pendingSeekPercent = null;
}

function seekBySeconds(seconds) {
    if (!DOM.audio || !Number.isFinite(DOM.audio.duration) || DOM.audio.duration <= 0) return;
    var currentTime = Number.isFinite(DOM.audio.currentTime) ? DOM.audio.currentTime : 0;
    seekToSeconds(currentTime + seconds);
}

function seekToSeconds(time) {
    if (!DOM.audio || !Number.isFinite(DOM.audio.duration) || DOM.audio.duration <= 0) return;
    DOM.audio.currentTime = Math.max(0, Math.min(DOM.audio.duration, time));
}

function seekToPercent(percent) {
    if (!DOM.audio) return;
    var p = clampPercent(percent);
    if (!DOM.audio.duration || !Number.isFinite(DOM.audio.duration)) {
        pendingSeekPercent = p;
        return;
    }
    seekToSeconds((p / 100) * DOM.audio.duration);
    pendingSeekPercent = null;
}

function isSpaceKey(key) {
    var normalizedKey = key.toLowerCase();
    return key === ' ' || normalizedKey === 'space' || normalizedKey === 'spacebar';
}

function setSpaceSpeedBoost(active) {
    if (isSpaceSpeedBoostActive === active) return;
    isSpaceSpeedBoostActive = active;
    updatePlayback();
}

function startSpacePress(event) {
    event.preventDefault();
    if (event.repeat || isSpaceKeyDown) return;
    isSpaceKeyDown = true;
    spacePressBecameHold = false;
    spacePressTimer = setTimeout(function () {
        spacePressTimer = null;
        if (!isSpaceKeyDown) return;
        spacePressBecameHold = true;
        setSpaceSpeedBoost(true);
    }, 200);
}

function finishSpacePress(togglePlayback) {
    if (!isSpaceKeyDown) return;
    if (spacePressTimer !== null) {
        clearTimeout(spacePressTimer);
        spacePressTimer = null;
    }
    var shouldTogglePlayback = togglePlayback && !spacePressBecameHold;
    isSpaceKeyDown = false;
    spacePressBecameHold = false;
    setSpaceSpeedBoost(false);
    if (shouldTogglePlayback && DOM.btnPlayPause) DOM.btnPlayPause.click();
}

function updateMediaSession(song) {
    var idle = !song;
    if ('mediaSession' in navigator && typeof MediaMetadata === 'function') {
        navigator.mediaSession.metadata = new MediaMetadata({
            title: idle ? 'DrayMusic' : (song.title || ''),
            artist: idle ? '' : (song.artist || ''),
            album: idle ? 'DrayMusic' : (song.album || 'DrayMusic'),
            artwork: [
                { src: idle ? 'assets/icon.png' : getSongArtworkUrl(song), sizes: '512x512', type: 'image/png' }
            ]
        });

        if (!mediaSessionHandlersRegistered) {
            navigator.mediaSession.setActionHandler('play', function () {
                if (currentIndex < 0 || !currentPlaylist[currentIndex]) {
                    if (!allSongs.length) return;
                    currentPlaylist = allSongs.slice(0);
                    playSong(0);
                    return;
                }
                safePlay(DOM.audio);
            });
            navigator.mediaSession.setActionHandler('pause', function () {
                pauseAudio();
            });
            navigator.mediaSession.setActionHandler('stop', function () {
                if (!DOM.audio) return;
                pauseAudio();
                DOM.audio.currentTime = 0;
                updatePlayPauseButtons();
            });
            mediaSessionHandlersRegistered = true;
        }

        navigator.mediaSession.setActionHandler('previoustrack', idle ? null : function () {
            playSong(currentIndex - 1);
        });
        navigator.mediaSession.setActionHandler('nexttrack', idle ? null : function () {
            playSong(currentIndex + 1);
        });
        navigator.mediaSession.setActionHandler('seekto', idle ? null : function (details) {
            if (DOM.audio && Number.isFinite(details.seekTime)) DOM.audio.currentTime = details.seekTime;
        });
        navigator.mediaSession.setActionHandler('seekbackward', idle ? null : function (details) {
            if (DOM.audio) DOM.audio.currentTime = Math.max(0, DOM.audio.currentTime - (details.seekOffset || 10));
        });
        navigator.mediaSession.setActionHandler('seekforward', idle ? null : function (details) {
            if (DOM.audio && Number.isFinite(DOM.audio.duration)) {
                DOM.audio.currentTime = Math.min(DOM.audio.duration, DOM.audio.currentTime + (details.seekOffset || 10));
            }
        });
        if (idle) navigator.mediaSession.playbackState = 'paused';
    }
    updateAndroidMediaSession(song);
}

function updateAndroidMediaSession(song) {
    if (!isNativeApp || !window.Capacitor.Plugins.AndroidMediaSession) return;

    var audio = DOM.audio;
    var playback = audio && !audio.paused && !audio.ended ? 'playing' : 'paused';
    var options = {
        active: !!song,
        title: song ? (song.title || '') : '',
        artist: song ? (song.artist || '') : '',
        album: song ? (song.album || 'DrayMusic') : 'DrayMusic',
        artwork: song ? getNativeArtworkUrl(song) : '',
        playback: playback,
        position: audio && Number.isFinite(audio.currentTime) ? audio.currentTime : 0,
        duration: audio && Number.isFinite(audio.duration) ? audio.duration : 0
    };

    window.Capacitor.Plugins.AndroidMediaSession.update(options).catch(function (error) {
        console.error('Could not update Android media session:', error);
    });
}

function getNativeArtworkUrl(song) {
    if (!song) return '';
    var artwork = getSongArtworkUrl(song);
    if (!artwork || /^(https?:|data:|blob:|file:)/i.test(artwork)) return artwork;
    try {
        return new URL(artwork, document.baseURI).href;
    } catch (error) {
        console.warn('Could not resolve album artwork URL:', artwork, error);
        return artwork;
    }
}

function addAndroidMediaSessionListener(session, eventName, handler) {
    try {
        session.addListener(eventName, handler);
    } catch (error) {
        console.error('Could not register Android media session action "' + eventName + '":', error);
    }
}

function registerAndroidMediaSessionActions() {
    if (!isNativeApp || !window.Capacitor.Plugins.AndroidMediaSession) return;
    var session = window.Capacitor.Plugins.AndroidMediaSession;
    addAndroidMediaSessionListener(session, 'play', function () {
        if (currentIndex < 0 || !currentPlaylist[currentIndex]) {
            if (!allSongs.length) return;
            currentPlaylist = allSongs.slice(0);
            playSong(0);
            return;
        }
        safePlay(DOM.audio);
    });
    addAndroidMediaSessionListener(session, 'pause', pauseAudio);
    addAndroidMediaSessionListener(session, 'stop', function () {
        if (!DOM.audio) return;
        pauseAudio();
        DOM.audio.currentTime = 0;
        updatePlayPauseButtons();
        updateAndroidMediaSession(currentPlaylist[currentIndex] || null);
    });
    addAndroidMediaSessionListener(session, 'next', function () { playSong(currentIndex + 1); });
    addAndroidMediaSessionListener(session, 'previous', function () { playSong(currentIndex - 1); });
    addAndroidMediaSessionListener(session, 'seek', function (event) {
        if (DOM.audio && Number.isFinite(event.position)) DOM.audio.currentTime = event.position / 1000;
        updateAndroidMediaSession(currentPlaylist[currentIndex] || null);
    });
}

function updateDownloadButton(song) {
    if (!DOM.btnDownloadSong) return;
    var canDownload = !!song && song.copyrighted === 'false';
    var tooltip = canDownload ? 'Save as' : "This song can't be downloaded";
    DOM.btnDownloadSong.disabled = !canDownload;
    DOM.btnDownloadSong.title = tooltip;
    DOM.btnDownloadSong.setAttribute('aria-label', tooltip);
}

var shareNotificationTimeout = null;
var nativeBackExitTimeout = null;

function showShareNotification(message) {
    if (!DOM.shareNotification) return;
    DOM.shareNotification.textContent = message;
    DOM.shareNotification.classList.add('show');
    clearTimeout(shareNotificationTimeout);
    shareNotificationTimeout = setTimeout(function () {
        DOM.shareNotification.classList.remove('show');
    }, 2800);
}

function clearNativeBackExitPrompt() {
    if (nativeBackExitTimeout !== null) {
        clearTimeout(nativeBackExitTimeout);
        nativeBackExitTimeout = null;
    }
    if (DOM.shareNotification && DOM.shareNotification.textContent === 'Go back again to exit DrayMusic') {
        DOM.shareNotification.classList.remove('show');
        clearTimeout(shareNotificationTimeout);
    }
}

function handleNativeBackButton() {
    if (currentPage !== HOME_PAGE_INDEX) {
        clearNativeBackExitPrompt();
        goToPage(HOME_PAGE_INDEX);
        return;
    }

    if (DOM.nowplayingPane && DOM.nowplayingPane.classList.contains('open')) {
        clearNativeBackExitPrompt();
        if (DOM.btnCloseNowPlaying) DOM.btnCloseNowPlaying.click();
        else DOM.nowplayingPane.classList.remove('open');
        return;
    }

    if (DOM.searchInput && document.activeElement === DOM.searchInput) {
        clearNativeBackExitPrompt();
        DOM.searchInput.blur();
        return;
    }

    if (nativeBackExitTimeout !== null) {
        clearNativeBackExitPrompt();
        window.Capacitor.Plugins.App.exitApp().catch(function (error) {
            console.error('Could not exit DrayMusic:', error);
        });
        return;
    }

    showShareNotification('Go back again to exit DrayMusic');
    nativeBackExitTimeout = setTimeout(function () {
        nativeBackExitTimeout = null;
    }, 2000);
}

function registerNativeBackButton() {
    if (!isNativeApp) return;
    try {
        var appPlugin = window.Capacitor.Plugins.App;
        if (!appPlugin || typeof appPlugin.addListener !== 'function') {
            console.error('Could not handle Android back button because the Capacitor App plugin is unavailable.');
            return;
        }
        appPlugin.addListener('backButton', handleNativeBackButton).catch(function (error) {
            console.error('Could not register Android back button handler:', error);
        });
    } catch (error) {
        console.error('Could not register Android back button handler:', error);
    }
}

function copyTextFallback(text) {
    var input = document.createElement('textarea');
    input.value = text;
    input.setAttribute('readonly', '');
    input.style.position = 'fixed';
    input.style.opacity = '0';
    document.body.appendChild(input);
    var copied;
    try {
        input.select();
        copied = document.execCommand('copy');
    } finally {
        input.parentNode.removeChild(input);
    }
    if (!copied) throw new Error('Clipboard copy was rejected');
}

function parseShareTimestamp(value) {
    var parts = String(value).trim().split(':');
    if (parts.length === 1) {
        if (!/^\d+(?:\.\d+)?$/.test(parts[0])) return null;
        var seconds = Number(parts[0]);
        return Number.isFinite(seconds) && seconds >= 0 ? Math.floor(seconds) : null;
    }

    if (parts.length > 3 || parts.some(function (part) { return !/^\d+$/.test(part); })) return null;
    var values = parts.map(Number);
    var last = values.length - 1;
    if (values[last] >= 60 || (values.length === 3 && values[1] >= 60)) return null;
    if (values.length === 2) return values[0] * 60 + values[1];
    return values[0] * 3600 + values[1] * 60 + values[2];
}

function shareCurrentSong() {
    var song = currentPlaylist[currentIndex];
    if (!song) return;

    var timestamp = null;
    if (DOM.shareWithTimestamp && DOM.shareWithTimestamp.checked) {
        timestamp = parseShareTimestamp(DOM.shareTimestampInput ? DOM.shareTimestampInput.value : '');
        if (timestamp === null) {
            showShareNotification('Enter a valid timestamp, such as 1:23');
            if (DOM.shareTimestampInput) DOM.shareTimestampInput.focus();
            return;
        }
    }

    var shareUrl = 'https://draydenthemiiyt-maker.github.io/draymusic.github.io/newWebdesktopExperience/main.html##song+' +
        encodeURIComponent(song.title || '');
    if (timestamp !== null) shareUrl += '&t=' + timestamp;

    if (isNativeApp) {
        var sharePlugin = window.Capacitor.Plugins.Share;
        if (!sharePlugin || typeof sharePlugin.share !== 'function') {
            console.error('Could not open native share sheet because the Capacitor Share plugin is unavailable.');
            showShareNotification('Could not open share sheet');
            return;
        }

        sharePlugin.share({
            title: song.title || 'DrayMusic',
            text: 'Listen to ' + (song.title || 'this song') + ' on DrayMusic',
            url: shareUrl,
            dialogTitle: 'Share song'
        }).catch(function (error) {
            console.error('Could not open native share sheet:', error);
            showShareNotification('Could not open share sheet');
        });
        return;
    }

    var copyPromise;
    try {
        copyPromise = navigator.clipboard && navigator.clipboard.writeText
            ? navigator.clipboard.writeText(shareUrl)
            : Promise.reject(new Error('Clipboard API is unavailable'));
    } catch (error) {
        copyPromise = Promise.reject(error);
    }

    copyPromise.then(function () {
        showShareNotification('Copied to clipboard Share with friends!');
    }).catch(function (clipboardError) {
        try {
            copyTextFallback(shareUrl);
            showShareNotification('Copied to clipboard Share with friends!');
        } catch (fallbackError) {
            console.error('Could not copy share link:', clipboardError, fallbackError);
            showShareNotification('Could not copy share link');
        }
    });
}

function downloadCurrentSong() {
    if (!isElectronApp) return;
    var song = currentPlaylist[currentIndex];
    if (!song || song.copyrighted !== 'false' || !DOM.btnDownloadSong) return;

    DOM.btnDownloadSong.disabled = true;
    var sourceUrl = song.blobUrl || song.url;
    fetch(sourceUrl).then(function (response) {
        if (!response.ok) throw new Error('Download request failed: ' + response.status);
        return response.blob();
    }).then(function (blob) {
        var objectUrl = URL.createObjectURL(blob);
        var anchor = document.createElement('a');
        var filename = String(song.title || 'song').replace(/[<>:"/\\|?*\x00-\x1f]/g, '_').trim();
        anchor.href = objectUrl;
        anchor.download = (filename || 'song') + '.mp3';
        document.body.appendChild(anchor);
        anchor.click();
        anchor.parentNode.removeChild(anchor);
        setTimeout(function () { URL.revokeObjectURL(objectUrl); }, 1000);
    }).catch(function (error) {
        console.error('Song download failed:', error);
        alert('Unable to download this song.');
    }).then(function () {
        updateDownloadButton(currentPlaylist[currentIndex]);
    });
}

function updateTrackArtwork(song) {
    var requestId = ++artworkRequestId;
    var fallbackArt = 'assets/icon.png';
    var artworkElements = [
        DOM.currentArt,
        DOM.nowplayingArt,
        document.getElementById('nowplayingArtBackground')
    ].filter(Boolean);

    for (var i = 0; i < artworkElements.length; i++) {
        artworkElements[i].src = fallbackArt;
        if (artworkElements[i] === DOM.currentArt || artworkElements[i] === DOM.nowplayingArt) {
            artworkElements[i].classList.add('art-loading');
        }
    }

    var artUrl = getSongArtworkUrl(song) || fallbackArt;
    if (artUrl === 'placeholder.png' || artUrl === fallbackArt) {
        for (var j = 0; j < artworkElements.length; j++) artworkElements[j].classList.remove('art-loading');
        return;
    }

    var image = new Image();
    image.onload = function () {
        if (requestId !== artworkRequestId) return;
        for (var j = 0; j < artworkElements.length; j++) {
            artworkElements[j].src = artUrl;
            artworkElements[j].classList.remove('art-loading');
        }
    };
    image.onerror = function () {
        if (requestId !== artworkRequestId) return;
        for (var j = 0; j < artworkElements.length; j++) artworkElements[j].classList.remove('art-loading');
    };
    image.src = artUrl;
}

function preloadNextQueueItem() {
    var nextSong = currentPlaylist.length > 1 && currentIndex >= 0
        ? currentPlaylist[(currentIndex + 1) % currentPlaylist.length]
        : null;

    if (!nextSong) {
        if (nextAudioPreloader) {
            nextAudioPreloader.pause();
            nextAudioPreloader.removeAttribute('src');
            nextAudioPreloader.load();
            nextAudioPreloader = null;
        }
        nextAudioPreloadUrl = '';
        nextArtworkPreloader = null;
        nextArtworkPreloadUrl = '';
        return;
    }

    var audioUrl = nextSong.blobUrl || nextSong.url;
    if (audioUrl && audioUrl !== nextAudioPreloadUrl) {
        if (nextAudioPreloader) {
            nextAudioPreloader.pause();
            nextAudioPreloader.removeAttribute('src');
            nextAudioPreloader.load();
        }
        nextAudioPreloader = document.createElement('audio');
        nextAudioPreloader.preload = 'auto';
        nextAudioPreloader.src = audioUrl;
        nextAudioPreloader.load();
        nextAudioPreloadUrl = audioUrl;
    }

    var nextArtUrl = getSongArtworkUrl(nextSong);
    if (nextArtUrl && nextArtUrl !== nextArtworkPreloadUrl) {
        nextArtworkPreloader = new Image();
        nextArtworkPreloader.src = nextArtUrl;
        nextArtworkPreloadUrl = nextArtUrl;
    }
}

function applyLyricsState() {
    var showPane = lyricsAvailable && !lyricsCollapsed;
    var showFab = lyricsAvailable && lyricsCollapsed;
    if (DOM.lyricsPane) {
        DOM.lyricsPane.classList.toggle('show', showPane);
        DOM.lyricsPane.setAttribute('aria-hidden', String(!showPane));
    }
    if (DOM.lyricsFab) {
        DOM.lyricsFab.classList.toggle('show', showFab);
        DOM.lyricsFab.tabIndex = showFab ? 0 : -1;
    }
}

function setLyricsCollapsed(collapsed) {
    lyricsCollapsed = !!collapsed;
    localStorage.setItem('drayLyricsCollapsed', String(lyricsCollapsed));
    applyLyricsState();
}

function showLyricsText(text, isStatus) {
    if (!DOM.lyricsText) return;
    DOM.lyricsText.textContent = text;
    DOM.lyricsText.classList.toggle('lyrics-status', !!isStatus);
    if (DOM.lyricsBody) DOM.lyricsBody.scrollTop = 0;
}

function updateLyricsForSong(song) {
    var requestId = ++lyricsRequestId;
    var lyricsUrl = song && song.lyrics ? song.lyrics : '';

    lyricsAvailable = !!lyricsUrl;
    applyLyricsState();

    if (!lyricsUrl) {
        showLyricsText('', false);
        if (DOM.lyricsSong) DOM.lyricsSong.textContent = '';
        return;
    }

    if (DOM.lyricsSong) DOM.lyricsSong.textContent = song.title || '';

    if (Object.prototype.hasOwnProperty.call(lyricsCache, lyricsUrl)) {
        showLyricsText(lyricsCache[lyricsUrl], false);
        return;
    }

    showLyricsText('Loading lyrics\u2026', true);
    fetch(lyricsUrl).then(function (response) {
        if (!response.ok) throw new Error('Lyrics request failed: ' + response.status);
        return response.text();
    }).then(function (text) {
        text = String(text || '').replace(/\r\n?/g, '\n').trim();
        lyricsCache[lyricsUrl] = text;
        if (requestId !== lyricsRequestId) return;
        showLyricsText(text || 'No lyrics found.', !text);
    })['catch'](function (error) {
        console.warn('Lyrics load failed:', error);
        if (requestId !== lyricsRequestId) return;
        showLyricsText("Couldn't load the lyrics.", true);
    });
}

function bindLyricsEvents() {
    if (DOM.btnCloseLyrics) DOM.btnCloseLyrics.addEventListener('click', function () { setLyricsCollapsed(true); });
    if (DOM.lyricsFab) DOM.lyricsFab.addEventListener('click', function () { setLyricsCollapsed(false); });
    applyLyricsState();
}

function showNowPlayingNotification(song, sessionId) {
    if (!isElectronApp || !isWindowMinimized || typeof window.Notification !== 'function') return;
    if (window.Notification.permission === 'denied') {
        console.warn('Now Playing notification was not shown because notification permission is denied.');
        return;
    }

    function showNotification() {
        if (!isWindowMinimized || sessionId !== playbackSessionId) return;
        try {
            new window.Notification('Now Playing: ' + song.title, {
                body: song.artist || '',
                icon: getSongArtworkUrl(song)
            });
        } catch (error) {
            console.error('Could not show Now Playing notification:', error);
        }
    }

    if (window.Notification.permission === 'default' && typeof window.Notification.requestPermission === 'function') {
        window.Notification.requestPermission().then(function (permission) {
            if (permission === 'granted') showNotification();
            else console.warn('Now Playing notification permission was not granted.');
        }).catch(function (error) {
            console.error('Could not request notification permission:', error);
        });
        return;
    }
    showNotification();
}

function playSong(index, shouldPlay, sharedTimestamp, isAutoAdvance) {
    if (!DOM.audio || currentPlaylist.length === 0) return;

    currentIndex = (index + currentPlaylist.length) % currentPlaylist.length;
    var song = currentPlaylist[currentIndex];
    if (!song || !song.url) return;
    playbackSessionId++;
    autoAdvanceNotificationSessionId = isAutoAdvance === true ? playbackSessionId : -1;
    pendingSharedSongTimestamp = Number.isFinite(sharedTimestamp) && sharedTimestamp >= 0 ? sharedTimestamp : null;
    if (pendingSharedSongTimestamp !== null) pendingSeekPercent = null;
    document.body.classList.remove('no-song');
    setPlayerControlsDisabled(false);
    if (DOM.btnStop) DOM.btnStop.disabled = false;
    playbackRequested = shouldPlay !== false;
    localStorage.setItem('drayLastSongUrl', song.url);
    if (DOM.btnFavorite) DOM.btnFavorite.disabled = false;
    if (DOM.btnAddToPlaylist) DOM.btnAddToPlaylist.disabled = false;
    updateDownloadButton(song);

    trackSourceChanging = true;
    var sourceChangeId = ++trackSourceChangeId;
    setTimeout(function () {
        if (sourceChangeId === trackSourceChangeId) trackSourceChanging = false;
    }, 1500);
    DOM.audio.src = song.blobUrl || song.url;
    if (shouldPlay !== false) safePlay(DOM.audio);
    else updateTrayPlaybackState(false);
    updateTrackTimeLabels(0, 0);

    updatePlayback();

    if (DOM.currentTitle) DOM.currentTitle.textContent = song.title;
    if (DOM.currentArtist) DOM.currentArtist.textContent = song.artist;
    updateTrackArtwork(song);
    updateLyricsForSong(song);
    var playPauseIcon = shouldPlay === false ? 'play_arrow' : 'pause';
    if (DOM.btnPlayPause) DOM.btnPlayPause.innerHTML = '<span class="material-symbols-rounded">' + playPauseIcon + '</span>';
    if (DOM.btnFavorite) {
        if (favoriteUrls.indexOf(song.url) !== -1) {
            DOM.btnFavorite.classList.add('fav-active');
            if (DOM.menuBtnFavorite) DOM.menuBtnFavorite.classList.add('fav-active');
        } else {
            DOM.btnFavorite.classList.remove('fav-active');
            if (DOM.menuBtnFavorite) DOM.menuBtnFavorite.classList.remove('fav-active');
        }
    }

    if (DOM.nowplayingTitle) DOM.nowplayingTitle.textContent = song.title;
    if (DOM.nowplayingArtist) DOM.nowplayingArtist.textContent = song.artist;
    if (DOM.btnPlayPauseNowPlaying) {
        DOM.btnPlayPauseNowPlaying.innerHTML = '<span class="material-symbols-rounded">' + playPauseIcon + '</span>';
    }

    updateMediaSession(song);
    updateDiscordRPCForSong(song);
    if (shouldPlay === false && 'mediaSession' in navigator) {
        navigator.mediaSession.playbackState = 'paused';
    }
    if (window.audio !== DOM.audio) window.audio = DOM.audio;
    syncSongOffline(song.url);
    preloadNextQueueItem();
}

var songCardObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        } else {
            entry.target.classList.remove('visible');
        }
    });
}, { threshold: 0.1 });

function observeSongCard(card) {
    var image = card.querySelector('img');
    if (image) {
        var markImageLoaded = function () {
            if (image.complete && image.naturalWidth > 0) {
                card.classList.add('image-loaded');
            }
        };
        image.addEventListener('load', markImageLoaded, { once: true });
        markImageLoaded();
    }
    songCardObserver.observe(card);
}

function compareAlphabetically(first, second) {
    return String(first || '').localeCompare(String(second || ''), undefined, { numeric: true, sensitivity: 'base' });
}

function getSongSection(title) {
    var firstLetter = String(title || '').trim().charAt(0).toUpperCase();
    return /^[A-Z]$/.test(firstLetter) ? firstLetter : '#';
}

function sortSongsByTitle(songs) {
    return songs.sort(function (first, second) {
        var firstSection = getSongSection(first.title);
        var secondSection = getSongSection(second.title);
        if (firstSection !== secondSection) {
            if (firstSection === '#') return 1;
            if (secondSection === '#') return -1;
            return compareAlphabetically(firstSection, secondSection);
        }
        return compareAlphabetically(first.title, second.title);
    });
}

function loadMusic() {
    var requestId = ++libraryLoadId;
    var xhr = new XMLHttpRequest();
    xhr.open('GET', MUSIC_CATALOG_URL, true);

    xhr.onload = function () {
        if (requestId !== libraryLoadId) return;
        if (xhr.status >= 200 && xhr.status < 300) {
            var xml;
            try {
                xml = new window.DOMParser().parseFromString(xhr.responseText, 'text/xml');
            } catch (error) {
                console.error('XML Parse Error', error);
                loadOfflineLibrary();
                return;
            }

            var items = xml.getElementsByTagName('song');
            if (xml.getElementsByTagName('parsererror').length || !items.length) {
                console.error('The online music catalogue could not be parsed.');
                loadOfflineLibrary();
                return;
            }
            var songs = [];

            for (var i = 0; i < items.length; i++) {
                var s = items[i];
                var getT = function (tag) {
                    var el = s.getElementsByTagName(tag)[0];
                    return el ? el.textContent : '';
                };
                songs.push({
                    title: getT('title') || 'Unknown Title',
                    artist: getT('artist') || 'Unknown Artist',
                    album: getT('album') || '',
                    publisher: getT('publisher') || '',
                    url: getT('url') || '',
                    art: getT('albumArt') || 'assets/icon.png',
                    copyrighted: getT('copyrighted').trim().toLowerCase(),
                    lyrics: getT('lyrics').trim()
                });
            }

            hydrateOnlineSongs(songs, function (hydratedSongs) {
                if (requestId !== libraryLoadId) return;
                if (!isOnline()) {
                    loadOfflineLibrary();
                    return;
                }
                replaceSongLibrary(hydratedSongs);
                syncAllSavedSongsOffline();
            });
        } else {
            console.error('Network error loading music:', xhr.status);
            loadOfflineLibrary();
        }
    };
    xhr.onerror = function () {
        if (requestId !== libraryLoadId) return;
        console.error('Network error loading music.');
        loadOfflineLibrary();
    };
    xhr.send();
}

function renderList(data, container, useHomeCarousel) {
    if (!container) container = DOM.songList;
    if (!container) return;

    if (!useHomeCarousel) sortSongsByTitle(data);
    if (data.length === 0) {
        renderEmptySongState(container);
        return;
    }

    var html = '';
    var currentSection = null;
    for (var i = 0; i < data.length; i++) {
        var song = data[i];
        if (!useHomeCarousel) {
            var section = getSongSection(song.title);
            if (section !== currentSection) {
                if (currentSection !== null) html += '</section>';
                html += '<section class="song-list-section" aria-label="' +
                    (section === '#' ? 'Songs with titles that do not start with a letter' : 'Songs starting with ' + section) +
                    '"><h3 class="song-list-section-title">' + section + '</h3>';
                currentSection = section;
            }
        }
        var isFav = (favoriteUrls.indexOf(song.url) !== -1);
        var starClass = isFav ? 'star-btn fav-active' : 'star-btn';

        html += '<div class="song-card" data-index="' + i + '" data-url="' + escapeHTML(song.url) + '">' +
            '<img src="' + escapeHTML(getSongArtworkUrl(song)) + '" alt="art">' +
            '<div class="info" style="flex:1;">' +
            '<h4>' + escapeHTML(song.title) + '</h4>' +
            '<p>' + escapeHTML(song.artist) + '</p>' +
            '</div>' +
            '</div>';
    }
    if (!useHomeCarousel && currentSection !== null) html += '</section>';
    container.innerHTML = html;

var cards = container.querySelectorAll('.song-card');
for (var c = 0; c < cards.length; c++) {
    observeSongCard(cards[c]);
        (function (card, idx) {
            card.addEventListener('click', function (e) {
                if (e.target.closest && e.target.closest('button')) return;
                currentPlaylist = data.slice(0);
                playSong(idx);
            });

            var touchTimer;
            var triggerContext = function (e, pageX, pageY) {
                e.preventDefault();
                showSongContextMenu(pageX, pageY, data[idx]);
            };

            card.addEventListener('contextmenu', function (e) {
                e.stopPropagation();
                triggerContext(e, e.pageX, e.pageY);
            });
            card.addEventListener('touchstart', function (e) {
                var touch = e.touches[0];
                touchTimer = setTimeout(function () { triggerContext(e, touch.pageX, touch.pageY); }, 600);
            }, { passive: true });
            card.addEventListener('touchend', function () { clearTimeout(touchTimer); });
            card.addEventListener('touchmove', function () { clearTimeout(touchTimer); });

        })(cards[c], Number(cards[c].getAttribute('data-index')));
    }
}

function renderEmptySongState(container) {
    container.innerHTML = '<p class="empty-song-state">Oops, there\'s nothing but crickets here! Check your spelling.</p>';
}

function renderFavorites() {
    if (!DOM.favoritesContainer) return;
    var favSongs = allSongs.filter(function (s) {
        return favoriteUrls.indexOf(s.url) !== -1;
    });
    if (favSongs.length === 0) {
        renderEmptySongState(DOM.favoritesContainer);
    } else {
        renderList(favSongs, DOM.favoritesContainer);
    }
}

function getArtistKey(artist) {
    return String(artist || '').trim().toLocaleLowerCase();
}

function getSongsByUrl() {
    var songsByUrl = Object.create(null);
    for (var i = 0; i < allSongs.length; i++) songsByUrl[allSongs[i].url] = allSongs[i];
    return songsByUrl;
}

function getRecentListeningSongs(songsByUrl, limit) {
    var recentSongs = [];
    var seenUrls = Object.create(null);
    for (var i = listeningHistory.length - 1; i >= 0 && recentSongs.length < limit; i--) {
        var url = listeningHistory[i].url;
        if (seenUrls[url] || !songsByUrl[url]) continue;
        seenUrls[url] = true;
        recentSongs.push(songsByUrl[url]);
    }
    return recentSongs;
}

function getListeningArtistStats(songsByUrl) {
    var counts = Object.create(null);
    for (var i = 0; i < listeningHistory.length; i++) {
        var song = songsByUrl[listeningHistory[i].url];
        if (!song) continue;
        var name = String(song.artist || 'Unknown Artist').trim() || 'Unknown Artist';
        var key = getArtistKey(name);
        if (!counts[key]) counts[key] = { name: name, count: 0 };
        counts[key].count++;
    }

    return Object.keys(counts).map(function (key) {
        return counts[key];
    }).sort(function (first, second) {
        return (second.count - first.count) || compareAlphabetically(first.name, second.name);
    });
}

function getRandomSongs(songs, limit, artistCounts) {
    var candidates = songs.slice();
    var chosen = [];
    artistCounts = artistCounts || Object.create(null);

    while (candidates.length && chosen.length < limit) {
        var weights = [];
        var totalWeight = 0;
        for (var i = 0; i < candidates.length; i++) {
            var artistWeight = Math.sqrt(artistCounts[getArtistKey(candidates[i].artist)] || 0) * 2;
            var weight = 1 + artistWeight;
            weights.push(weight);
            totalWeight += weight;
        }

        var selection = Math.random() * totalWeight;
        var selectedIndex = weights.length - 1;
        for (var w = 0; w < weights.length; w++) {
            selection -= weights[w];
            if (selection < 0) {
                selectedIndex = w;
                break;
            }
        }
        chosen.push(candidates.splice(selectedIndex, 1)[0]);
    }

    return chosen;
}

function getFreshRecommendations(artistCounts) {
    var recommendationCount = Math.min(10, allSongs.length);
    var candidates = allSongs.filter(function (song) {
        return lastRecommendationUrls.indexOf(song.url) === -1;
    });
    if (candidates.length < recommendationCount) candidates = allSongs.slice();

    var recommendations = getRandomSongs(candidates, 10, artistCounts);
    if (recommendations.length > 1 && recommendations.length === lastRecommendationUrls.length) {
        var currentUrls = recommendations.map(function (song) { return song.url; }).sort(compareAlphabetically);
        var previousUrls = lastRecommendationUrls.slice().sort(compareAlphabetically);
        var sameSet = currentUrls.every(function (url, index) { return url === previousUrls[index]; });
        if (sameSet) recommendations.push(recommendations.shift());
    }

    lastRecommendationUrls = recommendations.map(function (song) { return song.url; });
    return recommendations;
}

function addHomeSongSection(title, songs, actionLabel, action) {
    if (!DOM.homeContent || !songs.length) return;

    var section = document.createElement('section');
    section.className = 'home-section';
    var header = document.createElement('div');
    header.className = 'home-section-header';
    var heading = document.createElement('h2');
    heading.textContent = title;
    header.appendChild(heading);

    if (actionLabel && action) {
        var button = document.createElement('button');
        button.type = 'button';
        button.className = 'home-see-more';
        button.textContent = actionLabel;
        button.addEventListener('click', action);
        header.appendChild(button);
    }

    var list = document.createElement('div');
    list.className = 'home-song-list';
    section.appendChild(header);
    section.appendChild(list);
    DOM.homeContent.appendChild(section);
    renderList(songs.slice(), list, true);
}

function renderHome() {
    if (!DOM.homeContent) return;
    DOM.homeContent.innerHTML = '';

    var songsByUrl = getSongsByUrl();
    var artistStats = getListeningArtistStats(songsByUrl);
    var artistCounts = Object.create(null);
    for (var i = 0; i < artistStats.length; i++) {
        artistCounts[getArtistKey(artistStats[i].name)] = artistStats[i].count;
    }

    addHomeSongSection('Continue Listening', getRecentListeningSongs(songsByUrl, 5));
    addHomeSongSection('Recommended for You', getFreshRecommendations(artistCounts));

    var favoriteSongs = sortSongsByTitle(allSongs.filter(function (song) {
        return favoriteUrls.indexOf(song.url) !== -1;
    }));
    addHomeSongSection('Your Favorites', favoriteSongs.slice(0, 5), 'See More', function () {
        goToPage(1);
    });

    for (var artistIndex = 0; artistIndex < Math.min(artistStats.length, 3); artistIndex++) {
        var artist = artistStats[artistIndex];
        var artistSongs = allSongs.filter(function (song) {
            return getArtistKey(song.artist) === getArtistKey(artist.name);
        });
        addHomeSongSection('Music by ' + artist.name, getRandomSongs(artistSongs, 5));
    }
    homeNeedsRefresh = false;
}

function recordListeningHistory(song) {
    listeningHistory.push({ url: song.url, playedAt: Date.now() });
    if (listeningHistory.length > LISTENING_HISTORY_LIMIT) {
        listeningHistory.splice(0, listeningHistory.length - LISTENING_HISTORY_LIMIT);
    }
    saveListeningHistory();
    homeNeedsRefresh = true;
}

function renderSidebarPlaylists() {
    if (!DOM.sidebarPlaylistList) return;
    if (!isFullApp) {
        DOM.sidebarPlaylistList.innerHTML = '';
        return;
    }

    var playlistNames = getOrderedPlaylistNames();
    var staticPageCount = DOM.pageContainer.querySelectorAll('.page:not(.playlist-detail-page)').length;
    var sidebarHtml = '<div class="sidebar-playlists-header">' +
        '<span class="sidebar-playlists-heading">Your playlists</span>' +
        '<button type="button" class="sidebar-create-playlist" aria-label="Create playlist" title="Create playlist"><span class="material-symbols-rounded">add</span></button>' +
        '</div>';
    if (playlistNames.length === 0) {
        sidebarHtml += '<p class="sidebar-empty-playlists">Create a playlist!</p>';
    }
    for (var i = 0; i < playlistNames.length; i++) {
        var sidebarName = playlistNames[i];
        sidebarHtml += '<button class="sidebar-playlist-link" data-page="' + (staticPageCount + i) + '" data-name="' + escapeHTML(sidebarName) + '" title="' + escapeHTML(sidebarName) + '">' +
            '<span class="material-symbols-rounded">music_note</span>' +
            '<span class="sidebar-playlist-label">' + escapeHTML(sidebarName) + '</span>' +
            '</button>';
    }
    DOM.sidebarPlaylistList.innerHTML = sidebarHtml;
    bindPlaylistDragAndDrop(DOM.sidebarPlaylistList, '.sidebar-playlist-link', 'vertical');
    syncPlaylistDetailPages(playlistNames);
}

function getPlaylistDetailPage(playlistName) {
    if (!DOM.pageContainer) return null;
    var pages = DOM.pageContainer.querySelectorAll('.playlist-detail-page');
    for (var i = 0; i < pages.length; i++) {
        if (pages[i].getAttribute('data-playlist') === playlistName) return pages[i];
    }
    return null;
}

function getActivePlaylistPage() {
    return DOM.pageContainer ? DOM.pageContainer.querySelector('.playlist-detail-page.active') : null;
}

function updateSidebarSelection(index) {
    var navLinks = document.querySelectorAll('.sidebar-link');
    for (var i = 0; i < navLinks.length; i++) {
        var isActive = Number(navLinks[i].getAttribute('data-page')) === index;
        if (navLinks[i].classList.contains('portrait-nav-link') &&
            Number(navLinks[i].getAttribute('data-page')) === 2) {
            var staticPageCount = DOM.pageContainer.querySelectorAll('.page:not(.playlist-detail-page)').length;
            if (index >= staticPageCount) isActive = true;
        }
        navLinks[i].classList.toggle('active', isActive);
        if (isActive) navLinks[i].setAttribute('aria-current', 'page');
        else navLinks[i].removeAttribute('aria-current');
    }

    var playlistLinks = DOM.sidebarPlaylistList ? DOM.sidebarPlaylistList.querySelectorAll('.sidebar-playlist-link') : [];
    for (var j = 0; j < playlistLinks.length; j++) {
        var isPlaylistActive = Number(playlistLinks[j].getAttribute('data-page')) === index;
        playlistLinks[j].classList.toggle('active', isPlaylistActive);
        if (isPlaylistActive) playlistLinks[j].setAttribute('aria-current', 'page');
        else playlistLinks[j].removeAttribute('aria-current');
    }
}

function syncPlaylistDetailPages(playlistNames) {
    var pages = DOM.pageContainer.querySelectorAll('.playlist-detail-page');
    var activePageRemoved = false;
    for (var i = 0; i < pages.length; i++) {
        if (playlistNames.indexOf(pages[i].getAttribute('data-playlist')) === -1) {
            if (pages[i].classList.contains('active')) {
                pages[i].classList.remove('active');
                activePageRemoved = true;
            }
            pages[i].parentNode.removeChild(pages[i]);
        }
    }

    for (var j = 0; j < playlistNames.length; j++) {
        var playlistName = playlistNames[j];
        var page = getPlaylistDetailPage(playlistName);
        if (!page) {
            page = document.createElement('section');
            page.className = 'page playlist-detail-page';
            page.setAttribute('data-playlist', playlistName);
            page.innerHTML = '<div class="page-title-header">' +
                '<h2 class="playlist-page-title"></h2>' +
                '</div><div class="playlist-page-songs"></div>';
        }
        page.id = 'playlist-page-' + j;
        page.querySelector('.playlist-page-title').textContent = playlistName;
        DOM.pageContainer.appendChild(page);
    }

    var currentPages = DOM.pageContainer.querySelectorAll('.page');
    var activePageFound = false;
    for (var k = 0; k < currentPages.length; k++) {
        if (currentPages[k].classList.contains('active')) {
            currentPage = k;
            activePageFound = true;
            break;
        }
    }
    if (!activePageFound && activePageRemoved) {
        var playlistsPage = document.getElementById('playlistsList');
        if (playlistsPage) {
            playlistsPage.classList.add('active');
            currentPage = 2;
        }
    }
    updateSidebarSelection(currentPage);
}

function renderPlaylists() {
    if (!DOM.playlistsContainer) return;
    if (!isFullApp) return;

    var html = '';
    var playlistNames = getOrderedPlaylistNames();
    renderSidebarPlaylists();
    if (playlistNames.length === 0) {
        DOM.playlistsContainer.innerHTML = '<p class="empty-playlist-state">Create a playlist using the button above.</p>';
        return;
    }

    for (var p = 0; p < playlistNames.length; p++) {
        var pName = playlistNames[p];
        var songUrls = userPlaylists[pName] || [];
        var plSongs = allSongs.filter(function (s) { return songUrls.indexOf(s.url) !== -1; });
        sortSongsByTitle(plSongs);

        var grids = '';
        for (var i = 0; i < 4; i++) {
            if (plSongs[i]) {
                grids += '<img src="' + escapeHTML(getSongArtworkUrl(plSongs[i])) + '" alt="art" draggable="false">';
            } else {
                grids += '<div class="blank-square"></div>';
            }
        }

        html += '<div class="playlist-card" data-name="' + escapeHTML(pName) + '">' +
            '<div class="playlist-art-grid">' + grids + '</div>' +
            '<h4>' + escapeHTML(pName) + '</h4>' +
            '<span>' + songUrls.length + ' songs</span>' +
            '</div>';
    }
    DOM.playlistsContainer.innerHTML = html;
    bindPlaylistDragAndDrop(DOM.playlistsContainer, '.playlist-card', 'grid');

    var folders = DOM.playlistsContainer.querySelectorAll('.playlist-card');
    for (var f = 0; f < folders.length; f++) {
        (function (folder) {
            var name = folder.getAttribute('data-name');

            folder.addEventListener('click', function () { openPlaylistDetail(name); });

            folder.addEventListener('contextmenu', function (e) {
                e.preventDefault();
                e.stopPropagation();
                showPlaylistContextMenu(e.pageX, e.pageY, name);
            });

        })(folders[f]);
    }

    var detailPages = DOM.pageContainer.querySelectorAll('.playlist-detail-page');
    for (var d = 0; d < detailPages.length; d++) {
        renderPlaylistDetail(detailPages[d].getAttribute('data-playlist'));
    }
}

function getPlaylistPageIndex(playlistName) {
    var page = getPlaylistDetailPage(playlistName);
    if (!page || !DOM.pageContainer) return -1;
    return Array.prototype.indexOf.call(DOM.pageContainer.querySelectorAll('.page'), page);
}

function openPlaylistDetail(playlistName) {
    if (!Object.prototype.hasOwnProperty.call(userPlaylists, playlistName)) return;
    var activePlaylistPage = getActivePlaylistPage();
    if (activePlaylistPage && activePlaylistPage.getAttribute('data-playlist') === playlistName) return;
    if (!getPlaylistDetailPage(playlistName)) renderSidebarPlaylists();
    var pageIndex = getPlaylistPageIndex(playlistName);
    if (pageIndex < 0) return;
    if (!goToPage(pageIndex)) return;
    renderPlaylistDetail(playlistName);
}

function getSongsInPlaylist(playlistName) {
    var songUrls = userPlaylists[playlistName] || [];
    return sortSongsByTitle(allSongs.filter(function (song) {
        return songUrls.indexOf(song.url) !== -1;
    }));
}

function renderPlaylistDetail(playlistName) {
    var detailPage = getPlaylistDetailPage(playlistName);
    if (!detailPage) return;
    var songsContainer = detailPage.querySelector('.playlist-page-songs');
    var plSongs = getSongsInPlaylist(playlistName);

    if (plSongs.length === 0) {
        renderEmptySongState(songsContainer);
        return;
    }

    var html = '';
    var currentSection = null;
    for (var i = 0; i < plSongs.length; i++) {
        var s = plSongs[i];
        var section = getSongSection(s.title);
        if (section !== currentSection) {
            if (currentSection !== null) html += '</section>';
            html += '<section class="song-list-section" aria-label="' +
                (section === '#' ? 'Songs with titles that do not start with a letter' : 'Songs starting with ' + section) +
                '"><h3 class="song-list-section-title">' + section + '</h3>';
            currentSection = section;
        }
        html += '<div class="song-card" data-url="' + escapeHTML(s.url) + '">' +
            '<img src="' + escapeHTML(getSongArtworkUrl(s)) + '" alt="art">' +
            '<div class="info" onclick="window.playSongFromList(\'' + escapeHTML(s.url) + '\')">' +
            '<h4>' + escapeHTML(s.title) + '</h4>' +
            '<p>' + escapeHTML(s.artist) + '</p>' +
            '</div>' +
            '</div>';
    }
    if (currentSection !== null) html += '</section>';
    songsContainer.innerHTML = html;

    var detailCards = songsContainer.querySelectorAll('.song-card');
    for (var d = 0; d < detailCards.length; d++) {
        observeSongCard(detailCards[d]);
        (function (card, song) {
            card.addEventListener('contextmenu', function (e) {
                e.preventDefault();
                e.stopPropagation();
                showPlaylistSongContextMenu(e.pageX, e.pageY, playlistName, song);
            });
        })(detailCards[d], plSongs[d]);
    }
}

function removeSongFromPlaylist(playlistName, songUrl) {
    var currentSongs = userPlaylists[playlistName];
    if (!currentSongs) return;
    userPlaylists[playlistName] = currentSongs.filter(function (url) { return url !== songUrl; });
    savePlaylists();
    syncSongOffline(songUrl);
    renderPlaylists();
    renderPlaylistDetail(playlistName);
}

window.playSongFromList = function (url) {
    var activePage = getActivePlaylistPage();
    if (!activePage) return;

    var queue = getSongsInPlaylist(activePage.getAttribute('data-playlist'));
    for (var i = 0; i < queue.length; i++) {
        if (queue[i].url === url) {
            currentPlaylist = queue;
            playSong(i);
            return;
        }
    }
};

function goToPage(index) {
    if (isWidgetApp() && index !== 0) return false;
    if (!isFullApp && (index === 2 || index === 3 || index >= 5)) return false;
    var pages = DOM.pageContainer ? DOM.pageContainer.querySelectorAll('.page') : [];
    if (index < 0 || index >= pages.length) return false;
    var nextPage = pages[index];
    if (!nextPage) return false;
    if (nextPage.classList.contains('active')) {
        if (index === HOME_PAGE_INDEX && homeNeedsRefresh) renderHome();
        return false;
    }
    if (pageTransitionTimeout !== null) {
        clearTimeout(pageTransitionTimeout);
        pageTransitionTimeout = null;
    }

    var currentActivePage = DOM.pageContainer.querySelector('.page.active');
    for (var i = 0; i < pages.length; i++) {
        pages[i].classList.remove('leaving');
    }

    if (currentActivePage && currentActivePage !== nextPage) {
        currentActivePage.classList.remove('active');
        currentActivePage.classList.add('leaving');
        pageTransitionTimeout = setTimeout(function () {
            currentActivePage.classList.remove('leaving');
            pageTransitionTimeout = null;
        }, 180);
    }
    nextPage.classList.add('active');
    requestAnimationFrame(function () { nextPage.scrollTop = 0; });
    currentPage = index;

    updateSidebarSelection(index);
    if (index === 1) renderFavorites();
    if (index === 2) renderPlaylists();
    if (index === 3 && window.DrayThemes) window.DrayThemes.refresh();
    if (index === HOME_PAGE_INDEX) renderHome();
    return true;
}

var contextMenuPosition = null;

function getVisibleViewport() {
    var viewport = window.visualViewport;
    return {
        left: viewport ? viewport.offsetLeft : 0,
        top: viewport ? viewport.offsetTop : 0,
        width: viewport ? viewport.width : window.innerWidth,
        height: viewport ? viewport.height : window.innerHeight
    };
}

function positionContextMenu(x, y, menu) {
    var targetMenu = menu || DOM.contextMenu;
    targetMenu.style.visibility = 'hidden';
    targetMenu.style.display = 'block';
    contextMenuPosition = { x: x, y: y, menu: targetMenu };

    var viewport = getVisibleViewport();
    targetMenu.style.maxHeight = Math.max(80, viewport.height - 30) + 'px';
    targetMenu.style.overflowY = 'auto';
    var menuWidth = targetMenu.offsetWidth || 220;
    var menuHeight = targetMenu.offsetHeight || 250;

    var minX = viewport.left + 15;
    var minY = viewport.top + 15;
    var maxX = Math.max(minX, viewport.left + viewport.width - menuWidth - 15);
    var maxY = Math.max(minY, viewport.top + viewport.height - menuHeight - 15);
    var posX = Math.max(minX, Math.min(x, maxX));
    var posY = Math.max(minY, Math.min(y, maxY));

    targetMenu.style.left = posX + 'px';
    targetMenu.style.top = posY + 'px';
    targetMenu.style.visibility = 'visible';
}

function repositionOpenContextMenu() {
    if (!contextMenuPosition) return;
    var targetMenu = contextMenuPosition.menu;
    if (!targetMenu || !targetMenu.classList.contains('show')) return;
    positionContextMenu(contextMenuPosition.x, contextMenuPosition.y, targetMenu);
}

function hideContextMenu() {
    if (DOM.contextMenu) {
        DOM.contextMenu.classList.remove('show');
        DOM.contextMenu.style.display = 'none';
    }
    if (DOM.btnOverflowMenu) DOM.btnOverflowMenu.setAttribute('aria-expanded', 'false');
}

function showOverflowContextMenu(x, y) {
    if (!DOM.contextMenu || !DOM.contextOverflowOptions) return;
    hideRenamePlaylistMenu();
    hideCreatePlaylistMenu();
    activeTargetSong = null;
    activeTargetPlaylist = null;

    DOM.contextSongOptions.style.display = 'none';
    DOM.contextPlaylistOptions.style.display = 'none';
    DOM.contextPlaylistSongOptions.style.display = 'none';
    DOM.contextPlayerOptions.style.display = 'none';
    DOM.contextDesktopLaunchOptions.style.display = 'none';
    DOM.contextOverflowOptions.style.display = 'block';

    DOM.menuBtnShareSong.disabled = DOM.btnShareSong.disabled;
    DOM.menuBtnAddToPlaylist.disabled = DOM.btnAddToPlaylist.disabled;
    DOM.menuBtnPlayInDesktop.disabled = DOM.btnPlayInDesktop.disabled;
    DOM.menuBtnStopPlayback.disabled = DOM.btnStop.disabled;
    DOM.menuBtnDownloadSong.disabled = DOM.btnDownloadSong.disabled;
    DOM.menuBtnFavorite.disabled = DOM.btnFavorite.disabled;
    DOM.menuBtnLoop.disabled = DOM.btnLoop.disabled;

    DOM.contextMenu.style.visibility = 'hidden';
    DOM.contextMenu.style.display = 'block';
    var menuWidth = DOM.contextMenu.offsetWidth || 220;
    var menuHeight = DOM.contextMenu.offsetHeight || 180;
    positionContextMenu(x - menuWidth, y - menuHeight - 8);
    DOM.contextMenu.classList.add('show');
    DOM.btnOverflowMenu.setAttribute('aria-expanded', 'true');
}

function showDesktopLaunchContextMenu() {
    if (!DOM.contextMenu || !DOM.contextDesktopLaunchOptions) return;
    hideRenamePlaylistMenu();
    hideCreatePlaylistMenu();

    DOM.contextSongOptions.style.display = 'none';
    DOM.contextPlaylistOptions.style.display = 'none';
    DOM.contextPlaylistSongOptions.style.display = 'none';
    if (DOM.contextPlayerOptions) DOM.contextPlayerOptions.style.display = 'none';
    if (DOM.contextOverflowOptions) DOM.contextOverflowOptions.style.display = 'none';
    DOM.contextDesktopLaunchOptions.style.display = 'block';

    DOM.contextMenu.style.visibility = 'hidden';
    DOM.contextMenu.style.display = 'block';
    var viewport = getVisibleViewport();
    var menuWidth = DOM.contextMenu.offsetWidth || 260;
    var menuHeight = DOM.contextMenu.offsetHeight || 150;
    positionContextMenu(
        viewport.left + (viewport.width - menuWidth) / 2,
        viewport.top + (viewport.height - menuHeight) / 2
    );
}

function updateContextMenuBackdrop() {
    var backdrop = document.getElementById('contextMenuBackdrop');
    if (!backdrop) return;
    var menus = [DOM.contextMenu, DOM.renamePlaylistMenu, DOM.createPlaylistMenu];
    var isOpen = menus.some(function (menu) { return menu && menu.classList.contains('show'); });
    backdrop.classList.toggle('show', isOpen);
}

function hideRenamePlaylistMenu() {
    if (!DOM.renamePlaylistMenu) return;
    DOM.renamePlaylistMenu.classList.remove('show');
    DOM.renamePlaylistMenu.style.display = 'none';
    updateContextMenuBackdrop();
}

function hideCreatePlaylistMenu() {
    if (!DOM.createPlaylistMenu) return;
    DOM.createPlaylistMenu.classList.remove('show');
    DOM.createPlaylistMenu.style.display = 'none';
    updateContextMenuBackdrop();
}

function openCreatePlaylistMenu(x, y) {
    if (!isFullApp) return;
    if (!DOM.createPlaylistMenu || !DOM.createPlaylistMenuInput) return;
    hideRenamePlaylistMenu();
    activeTargetPlaylist = null;
    activeTargetSong = null;
    DOM.createPlaylistMenuInput.value = '';
    DOM.contextMenu.classList.remove('show');
    DOM.contextMenu.style.visibility = 'hidden';
    positionContextMenu(x, y, DOM.createPlaylistMenu);
    DOM.createPlaylistMenu.classList.add('show');
    updateContextMenuBackdrop();
    setTimeout(function () {
        if (DOM.createPlaylistMenu.classList.contains('show')) DOM.createPlaylistMenuInput.focus();
    }, 300);
}

function commitCreatePlaylist() {
    if (!DOM.createPlaylistMenuInput) return;
    var name = DOM.createPlaylistMenuInput.value.trim();
    if (!name) {
        DOM.createPlaylistMenuInput.focus();
        return;
    }
    if (Object.prototype.hasOwnProperty.call(userPlaylists, name)) {
        alert('A playlist with that name already exists.');
        DOM.createPlaylistMenuInput.focus();
        DOM.createPlaylistMenuInput.select();
        return;
    }

    userPlaylists[name] = [];
    savePlaylists();
    hideCreatePlaylistMenu();
    renderPlaylists();
}

function showSongContextMenu(x, y, song) {
    if (!isFullApp) return;
    if (!DOM.contextMenu || !DOM.contextPlaylistItems) return;
    hideRenamePlaylistMenu();
    hideCreatePlaylistMenu();
    activeTargetSong = song;
    activeTargetPlaylist = null;

    DOM.contextPlaylistOptions.style.display = 'none';
    DOM.contextPlaylistSongOptions.style.display = 'none';
    DOM.contextSongOptions.style.display = 'block';
    if (DOM.contextDesktopLaunchOptions) DOM.contextDesktopLaunchOptions.style.display = 'none';

    if (DOM.contextPlayerOptions) DOM.contextPlayerOptions.style.display = 'none';
    if (DOM.contextOverflowOptions) DOM.contextOverflowOptions.style.display = 'none';

    positionContextMenu(x, y);

    var html = '';
    var playlistNames = getOrderedPlaylistNames();
    for (var i = 0; i < playlistNames.length; i++) {
        var pName = playlistNames[i];
        var hasSong = (userPlaylists[pName].indexOf(song.url) !== -1);
        var icon = hasSong ? 'check_box' : 'check_box_outline_blank';
        var accentColor = '#00a0ff';

        html += '<li data-name="' + escapeHTML(pName) + '">' + escapeHTML(pName) +
            '<span class="material-symbols-rounded" style="color:' + accentColor + '">' + icon + '</span></li>';
    }
    DOM.contextPlaylistItems.innerHTML = html;

    var items = DOM.contextPlaylistItems.querySelectorAll('li');
    for (var j = 0; j < items.length; j++) {
        (function (item) {
            item.addEventListener('click', function () {
                var name = item.getAttribute('data-name');
                var idx = userPlaylists[name].indexOf(activeTargetSong.url);

                if (idx === -1) userPlaylists[name].push(activeTargetSong.url);
                else userPlaylists[name].splice(idx, 1);

                savePlaylists();
                syncSongOffline(activeTargetSong.url);
                renderPlaylists();

                var activePlaylistPage = getActivePlaylistPage();
                if (activePlaylistPage && activePlaylistPage.getAttribute('data-playlist') === name) {
                    renderPlaylistDetail(name);
                }
                hideContextMenu();
            });
        })(items[j]);
    }
}

function showPlaylistContextMenu(x, y, playlistName) {
    if (!DOM.contextMenu) return;
    hideRenamePlaylistMenu();
    hideCreatePlaylistMenu();
    activeTargetPlaylist = playlistName;
    activeTargetSong = null;

    DOM.contextSongOptions.style.display = 'none';
    DOM.contextPlaylistOptions.style.display = 'block';
    DOM.contextPlaylistSongOptions.style.display = 'none';
    if (DOM.contextDesktopLaunchOptions) DOM.contextDesktopLaunchOptions.style.display = 'none';

    if (DOM.contextPlayerOptions) DOM.contextPlayerOptions.style.display = 'none';
    if (DOM.contextOverflowOptions) DOM.contextOverflowOptions.style.display = 'none';

    positionContextMenu(x, y);
}

function showPlaylistSongContextMenu(x, y, playlistName, song) {
    if (!DOM.contextMenu) return;
    hideRenamePlaylistMenu();
    hideCreatePlaylistMenu();
    activeTargetPlaylist = playlistName;
    activeTargetSong = song;

    DOM.contextSongOptions.style.display = 'none';
    DOM.contextPlaylistOptions.style.display = 'none';
    DOM.contextPlaylistSongOptions.style.display = 'block';
    if (DOM.contextDesktopLaunchOptions) DOM.contextDesktopLaunchOptions.style.display = 'none';
    if (DOM.contextPlayerOptions) DOM.contextPlayerOptions.style.display = 'none';
    if (DOM.contextOverflowOptions) DOM.contextOverflowOptions.style.display = 'none';

    positionContextMenu(x, y);
}

function openRenamePlaylistMenu() {
    if (!activeTargetPlaylist || !DOM.renamePlaylistMenu || !DOM.renamePlaylistInput) return;
    hideCreatePlaylistMenu();

    var x = parseFloat(DOM.contextMenu.style.left) || 15;
    var y = parseFloat(DOM.contextMenu.style.top) || 15;
    DOM.renamePlaylistInput.value = activeTargetPlaylist;
    DOM.contextMenu.classList.remove('show');
    DOM.contextMenu.style.visibility = 'hidden';
    positionContextMenu(x, y, DOM.renamePlaylistMenu);
    DOM.renamePlaylistMenu.classList.add('show');
    updateContextMenuBackdrop();
    DOM.renamePlaylistInput.focus();
    DOM.renamePlaylistInput.select();
}

function commitPlaylistRename() {
    var oldName = activeTargetPlaylist;
    if (!oldName || !DOM.renamePlaylistInput) return;

    var newName = DOM.renamePlaylistInput.value.trim();
    if (!newName) {
        DOM.renamePlaylistInput.focus();
        return;
    }
    if (newName === oldName) {
        hideRenamePlaylistMenu();
        activeTargetPlaylist = null;
        return;
    }
    if (Object.prototype.hasOwnProperty.call(userPlaylists, newName)) {
        alert('A playlist with that name already exists.');
        DOM.renamePlaylistInput.focus();
        DOM.renamePlaylistInput.select();
        return;
    }

    var activePage = getActivePlaylistPage();
    var wasActive = activePage && activePage.getAttribute('data-playlist') === oldName;
    var orderedNames = getOrderedPlaylistNames();
    var playlistOrderIndex = orderedNames.indexOf(oldName);
    var songsToSync = userPlaylists[oldName] || [];
    userPlaylists[newName] = songsToSync;
    delete userPlaylists[oldName];
    if (playlistOrderIndex !== -1) {
        orderedNames[playlistOrderIndex] = newName;
        playlistOrder = orderedNames;
    }
    savePlaylists();
    songsToSync.forEach(function (url) { syncSongOffline(url); });

    hideRenamePlaylistMenu();
    hideContextMenu();
    renderPlaylists();
    if (wasActive) openPlaylistDetail(newName);
    activeTargetPlaylist = null;
}

function createImpulseResponse(duration, decay) {
    if (!audioCtx) return null;
    var sampleRate = audioCtx.sampleRate;
    var length = sampleRate * duration;
    var impulse = audioCtx.createBuffer(2, length, sampleRate);

    for (var i = 0; i < 2; i++) {
        var channelData = impulse.getChannelData(i);
        for (var j = 0; j < length; j++) {
            channelData[j] = (Math.random() * 2 - 1) * Math.pow(1 - j / length, decay);
        }
    }
    return impulse;
}

function initAudioEngine() {
    if (audioCtx) return;
    try {
        var AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;

        audioCtx = new AudioContextClass();
        var source = audioCtx.createMediaElementSource(DOM.audio);
        
        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 256;
        
        var freqs = [31, 62, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];
        
        source.connect(analyser);
        var lastNode = analyser; 

        for (var i = 0; i < freqs.length; i++) {
            var f = audioCtx.createBiquadFilter();
            f.type = (i === 0) ? 'lowshelf' : ((i === 9) ? 'highshelf' : 'peaking');
            f.frequency.value = freqs[i];
            f.gain.value = 0;
            lastNode.connect(f);
            filters.push(f);
            lastNode = f;
        }

        splitterNode = audioCtx.createChannelSplitter(2);
        mergerNode = audioCtx.createChannelMerger(2);
        
        midGainNode = audioCtx.createGain();
        sideGainNode = audioCtx.createGain();
        
        midGainNode.gain.value = 1;
        sideGainNode.gain.value = 1;

        var invertGain = audioCtx.createGain();
        invertGain.gain.value = -1;

        lastNode.connect(splitterNode);
        splitterNode.connect(midGainNode, 0);
        splitterNode.connect(midGainNode, 1);
        splitterNode.connect(sideGainNode, 0);
        splitterNode.connect(invertGain, 1);
        invertGain.connect(sideGainNode);
        midGainNode.connect(mergerNode, 0, 0);
        midGainNode.connect(mergerNode, 0, 1);
        sideGainNode.connect(mergerNode, 0, 0);
        
        var sideInvertOut = audioCtx.createGain();
        sideInvertOut.gain.value = -1;
        sideGainNode.connect(sideInvertOut);
        sideInvertOut.connect(mergerNode, 0, 1);

        var processedNode = mergerNode;

        echoDelayNode = audioCtx.createDelay(2.0);
        echoFeedbackNode = audioCtx.createGain();
        echoWetGainNode = audioCtx.createGain();
        echoDelayNode.delayTime.value = 0.3;
        echoFeedbackNode.gain.value = 0.3;
        echoWetGainNode.gain.value = 0;
        processedNode.connect(echoDelayNode);
        echoDelayNode.connect(echoFeedbackNode);
        echoFeedbackNode.connect(echoDelayNode);
        echoDelayNode.connect(echoWetGainNode);
        dryGain = audioCtx.createGain();
        wetGain = audioCtx.createGain();
        dryGain.gain.value = 1;
        wetGain.gain.value = 0;
        reverbNode = audioCtx.createConvolver();
        reverbNode.buffer = createImpulseResponse(3, 4);
        processedNode.connect(dryGain);
        processedNode.connect(reverbNode);
        reverbNode.connect(wetGain);
        dryGain.connect(audioCtx.destination);
        wetGain.connect(audioCtx.destination);
        echoWetGainNode.connect(audioCtx.destination);

        applyAudioSettingsToNodes();

    } catch (e) {
        console.warn("Audio Engine Init Failed:", e);
    }
}

function updatePlayback() {
    if (!DOM.audio) return;
    if (DOM.speedSlider) {
        var speed = parseFloat(DOM.speedSlider.value) * (isSpaceSpeedBoostActive ? 2 : 1);
        DOM.audio.playbackRate = speed;
        if (DOM.speedLabel) DOM.speedLabel.textContent = speed.toFixed(2) + 'x';
    }
    if (DOM.preservePitch) {
        var lock = DOM.preservePitch.checked;
        DOM.audio.preservesPitch = lock;
        DOM.audio.mozPreservesPitch = lock;
    }
}

function updateDiscordRPCForSong(song) {
    if (!song || song.url === lastDiscordSongUrl || !windowApi || !windowApi.updateDiscordRPC) return;
    lastDiscordSongUrl = song.url;
    windowApi.updateDiscordRPC({
        title: song.title,
        artist: song.artist,
        art: song.art
    });
}

function updateDiscordRPCForBrowsing() {
    lastDiscordSongUrl = null;
    if (!windowApi || !windowApi.updateDiscordRPC) return;
    windowApi.updateDiscordRPC({
        title: 'Browsing the library',
        artist: 'DrayMusic',
        art: 'logo'
    });
}

function bindLiveSlider(el, callback) {
    if (!el) return;
    el.addEventListener('input', callback);
    el.addEventListener('change', callback);
}

function blurSliderAfterPointerInteraction(slider) {
    if (!slider) return;
    slider.addEventListener('pointerup', function () {
        if (document.activeElement === slider) slider.blur();
    });
}

function bindTouchVolumeHold() {
    if (!DOM.btnVolume || !DOM.masterVolumeSlider) return;

    var volumeControl = document.getElementById('volumeControl');
    var pointerId = null;
    var startX = 0;
    var startY = 0;
    var holdTimer = null;
    var holdActive = false;

    function setVolumeFromPointer(event) {
        var bounds = DOM.masterVolumeSlider.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right ||
            event.clientY < bounds.top || event.clientY > bounds.bottom || !bounds.width) return;

        var min = Number(DOM.masterVolumeSlider.min) || 0;
        var max = Number(DOM.masterVolumeSlider.max) || 1;
        var value = min + Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width)) * (max - min);
        var step = Number(DOM.masterVolumeSlider.step);
        if (Number.isFinite(step) && step > 0) value = min + Math.round((value - min) / step) * step;
        DOM.masterVolumeSlider.value = String(Math.max(min, Math.min(max, value)));
        DOM.masterVolumeSlider.dispatchEvent(new Event('input', { bubbles: true }));
    }

    function finishHold(event) {
        if (pointerId !== event.pointerId) return;
        clearTimeout(holdTimer);
        if (holdActive) {
            setVolumeFromPointer(event);
            DOM.masterVolumeSlider.blur();
            if (volumeControl) volumeControl.classList.remove('is-open');
            holdActive = false;
            suppressNextVolumeClick = event.type === 'pointerup';
            clearTimeout(volumeClickResetTimer);
            volumeClickResetTimer = setTimeout(function () { suppressNextVolumeClick = false; }, 250);
        }
        pointerId = null;
    }

    DOM.btnVolume.addEventListener('pointerdown', function (event) {
        if (event.pointerType !== 'touch' || event.button !== 0) return;
        pointerId = event.pointerId;
        startX = event.clientX;
        startY = event.clientY;
        holdActive = false;
        holdTimer = setTimeout(function () {
            if (pointerId !== event.pointerId) return;
            holdActive = true;
            if (volumeControl) volumeControl.classList.add('is-open');
            DOM.masterVolumeSlider.focus();
        }, 300);
    });

    document.addEventListener('pointermove', function (event) {
        if (pointerId !== event.pointerId) return;
        if (!holdActive) {
            var deltaX = event.clientX - startX;
            var deltaY = event.clientY - startY;
            if (deltaX * deltaX + deltaY * deltaY > 144) {
                clearTimeout(holdTimer);
                pointerId = null;
            }
            return;
        }
        setVolumeFromPointer(event);
    });

    document.addEventListener('pointerup', finishHold);
    document.addEventListener('pointercancel', finishHold);
}

function bindEvents() {
    if (DOM.audioEffectsHeading && window.api && window.api.openDevTools) {
        var audioEffectsHeadingClicks = 0;
        DOM.audioEffectsHeading.addEventListener('click', function () {
            audioEffectsHeadingClicks++;
            if (audioEffectsHeadingClicks === 8) {
                audioEffectsHeadingClicks = 0;
                window.api.openDevTools();
            }
        });
    }

    document.addEventListener('contextmenu', function (e) {
        e.preventDefault();
    });
    document.addEventListener('keydown', function (e) {
        var target = e.target;
        var key = e.key.toLowerCase();
        var isSearchShortcut = key === '/';
        if (e.altKey || e.ctrlKey || e.metaKey || (e.shiftKey && !isSearchShortcut) ||
            (target && (target.isContentEditable ||
                (target.matches && target.matches('input, textarea, select'))))) return;

        if (isSpaceKey(e.key)) {
            startSpacePress(e);
            return;
        }
        if (isSearchShortcut) {
            e.preventDefault();
            if (DOM.searchInput) DOM.searchInput.focus();
            return;
        }

        switch (key) {
            case 'arrowleft':
                e.preventDefault();
                seekBySeconds(-5);
                break;
            case 'arrowright':
                e.preventDefault();
                seekBySeconds(5);
                break;
            case 'arrowup':
                e.preventDefault();
                playSong(currentIndex < 0 ? currentPlaylist.length - 1 : currentIndex - 1);
                break;
            case 'arrowdown':
                e.preventDefault();
                playSong(currentIndex + 1);
                break;
            case 'j':
                e.preventDefault();
                seekBySeconds(-10);
                break;
            case 'l':
                e.preventDefault();
                seekBySeconds(10);
                break;
            case 'home':
                e.preventDefault();
                if (currentPlaylist[currentIndex]) seekToPercent(0);
                break;
            case 'end':
                e.preventDefault();
                if (currentPlaylist[currentIndex] && DOM.audio && Number.isFinite(DOM.audio.duration)) {
                    seekToSeconds(DOM.audio.duration - 10);
                }
                break;
            case 'k':
                e.preventDefault();
                if (DOM.btnPlayPause) DOM.btnPlayPause.click();
                break;
        }
        if (/^[0-9]$/.test(key) && currentPlaylist[currentIndex]) {
            e.preventDefault();
            seekToPercent(Number(key) * 10);
        }
    });
    document.addEventListener('keyup', function (e) {
        if (isSpaceKey(e.key)) finishSpacePress(true);
    });
    window.addEventListener('blur', function () {
        finishSpacePress(false);
    });
    document.addEventListener('input', function (e) {
        if (e.target && e.target.matches && e.target.matches('input[type="range"]')) {
            updateRangeFill(e.target);
        }
    });
    document.addEventListener('change', function (e) {
        if (e.target && e.target.matches && e.target.matches('input[type="range"]')) {
            updateRangeFill(e.target);
        }
    });

    if (DOM.btnVolume) DOM.btnVolume.addEventListener('click', function () {
        if (suppressNextVolumeClick) {
            suppressNextVolumeClick = false;
            clearTimeout(volumeClickResetTimer);
            return;
        }
        setAudioMuted(!isAudioMuted);
    });
    bindTouchVolumeHold();
    if (DOM.masterVolumeSlider) DOM.masterVolumeSlider.addEventListener('input', function () {
        lastMasterVolume = Number(DOM.masterVolumeSlider.value);
        if (DOM.audio) DOM.audio.volume = lastMasterVolume;
        updateMasterVolumePercent();
        try {
            localStorage.setItem('drayMasterVolume', String(lastMasterVolume));
        } catch (e) {}
        if (isAudioMuted) setAudioMuted(false);
        else updateVolumeButton();
    });
    blurSliderAfterPointerInteraction(DOM.masterVolumeSlider);
    blurSliderAfterPointerInteraction(DOM.seekBar);
    blurSliderAfterPointerInteraction(DOM.seekBarNowPlaying);

    if (DOM.btnPlayPauseNowPlaying) {
        DOM.btnPlayPauseNowPlaying.addEventListener('click', function () {
            if (DOM.audio.paused) {
                DOM.audio.play();
                this.innerHTML = '<span class="material-symbols-rounded">pause</span>';
            } else {
                pauseAudio();
                this.innerHTML = '<span class="material-symbols-rounded">play_arrow</span>';
            }
        });
    }

    if (DOM.btnNextNowPlaying) {
        DOM.btnNextNowPlaying.addEventListener('click', function() { playSong(currentIndex + 1); });
    }
    if (DOM.btnPrevNowPlaying) {
        DOM.btnPrevNowPlaying.addEventListener('click', function() { playSong(currentIndex - 1); });
    }

    if (windowApi && windowApi.onTrayPrevious && DOM.btnPrev) {
        windowApi.onTrayPrevious(function () { DOM.btnPrev.click(); });
    }
    if (windowApi && windowApi.onTrayPlayPause && DOM.btnPlayPause) {
        windowApi.onTrayPlayPause(function () { DOM.btnPlayPause.click(); });
    }
    if (windowApi && windowApi.onTrayNext && DOM.btnNext) {
        windowApi.onTrayNext(function () { DOM.btnNext.click(); });
    }

    bindLiveSlider(DOM.stereoWidthSlider, function (e) {
        var val = parseFloat(e.target.value);
        if (sideGainNode) sideGainNode.gain.value = val;
        var lbl = document.getElementById('stereoWidthLabel');
        if (lbl) lbl.textContent = val.toFixed(2);
    });

    bindLiveSlider(DOM.centerGainSlider, function (e) {
        var val = parseFloat(e.target.value);
        if (midGainNode) midGainNode.gain.value = val;
        var lbl = document.getElementById('centerGainLabel');
        if (lbl) lbl.textContent = val.toFixed(2);
    });

    bindLiveSlider(DOM.echoTimeSlider, function (e) {
        var val = parseFloat(e.target.value);
        if (echoDelayNode) echoDelayNode.delayTime.value = val;
        var lbl = document.getElementById('echoTimeLabel');
        if (lbl) lbl.textContent = val.toFixed(2) + 's';
    });

    bindLiveSlider(DOM.echoFeedbackSlider, function (e) {
        var val = parseFloat(e.target.value);
        if (echoFeedbackNode) echoFeedbackNode.gain.value = val;
        var lbl = document.getElementById('echoFeedbackLabel');
        if (lbl) lbl.textContent = val.toFixed(2);
    });

    bindLiveSlider(DOM.echoMixSlider, function (e) {
        var val = parseFloat(e.target.value);
        if (echoWetGainNode) echoWetGainNode.gain.value = val;
        var lbl = document.getElementById('echoMixLabel');
        if (lbl) lbl.textContent = val.toFixed(2);
    });
    
    DOM.audio.addEventListener('timeupdate', function() {
        if (DOM.seekBarNowPlaying && DOM.audio.duration) {
            DOM.seekBarNowPlaying.max = DOM.audio.duration;
            DOM.seekBarNowPlaying.value = DOM.audio.currentTime;
            updateRangeFill(DOM.seekBarNowPlaying);
        }
    });

    if (DOM.seekBarNowPlaying) {
        DOM.seekBarNowPlaying.addEventListener('input', function() {
            DOM.audio.currentTime = this.value;
            updateRangeFill(this);
            updateTrackTimeLabels(DOM.audio.currentTime, DOM.audio.duration);
        });
    }

if (isFullApp && DOM.openNowPlaying && DOM.nowplayingPane) {
    DOM.openNowPlaying.addEventListener('click', function () {
        DOM.nowplayingPane.classList.add('open');
        
        if (document.documentElement.requestFullscreen) {
            document.documentElement.requestFullscreen().catch(err => {
                console.error("Error attempting to enable fullscreen:", err);
            });
        }
    });
}

if (DOM.btnCloseNowPlaying && DOM.nowplayingPane) {
    DOM.btnCloseNowPlaying.addEventListener('click', function () {
        DOM.nowplayingPane.classList.remove('open');
        
        if (document.fullscreenElement && document.exitFullscreen) {
            document.exitFullscreen().catch(err => {
                console.error("Error attempting to exit fullscreen:", err);
            });
        }
    });
}

    if (DOM.btnPlayPause) {
        DOM.btnPlayPause.addEventListener('click', function () {
            if (DOM.audio.paused) {
                safePlay(DOM.audio);
                DOM.btnPlayPause.innerHTML = '<span class="material-symbols-rounded">pause</span>';
            } else {
                pauseAudio();
                DOM.btnPlayPause.innerHTML = '<span class="material-symbols-rounded">play_arrow</span>';
            }
        });
    }

    if (DOM.btnNext) DOM.btnNext.addEventListener('click', function () { playSong(currentIndex + 1); });
    if (DOM.btnPrev) DOM.btnPrev.addEventListener('click', function () { playSong(currentIndex - 1); });
    if (DOM.btnLoop) {
        DOM.btnLoop.addEventListener('click', function () {
            isLooping = !isLooping;
            if (isLooping) {
                DOM.btnLoop.classList.add('active');
                if (DOM.menuBtnLoop) DOM.menuBtnLoop.classList.add('active');
            } else {
                DOM.btnLoop.classList.remove('active');
                if (DOM.menuBtnLoop) DOM.menuBtnLoop.classList.remove('active');
            }
        });
    }

    if (DOM.seekBar) {
        var startSeeking = function () { if (DOM.progressWrapper) DOM.progressWrapper.classList.add('seeking'); };
        var stopSeeking = function () { if (DOM.progressWrapper) DOM.progressWrapper.classList.remove('seeking'); };

        bindLiveSlider(DOM.seekBar, function (e) {
            updateSeekUI(e.target.value);
            applySeekToAudio(e.target.value);
            updateTrackTimeLabels(
                (Number(e.target.value) / 100) * DOM.audio.duration,
                DOM.audio.duration
            );
        });

        DOM.seekBar.addEventListener('pointerdown', startSeeking);
        DOM.seekBar.addEventListener('touchstart', startSeeking);
        DOM.seekBar.addEventListener('mousedown', startSeeking);

        window.addEventListener('pointerup', stopSeeking);
        window.addEventListener('pointercancel', stopSeeking);
        window.addEventListener('touchend', stopSeeking);
        window.addEventListener('mouseup', stopSeeking);
    }

    if (DOM.audio) {
        DOM.audio.addEventListener('emptied', function () {
            if (currentIndex === -1) updateMediaSession(null);
        });

        DOM.audio.addEventListener('loadedmetadata', function () {
            trackSourceChanging = false;
            trackSourceChangeId++;
            if (pendingSharedSongTimestamp !== null) {
                seekToSeconds(pendingSharedSongTimestamp);
                pendingSharedSongTimestamp = null;
            }
            if (pendingSeekPercent !== null) applySeekToAudio(pendingSeekPercent);
            if (isFinite(DOM.audio.duration)) {
                updateSeekUI((DOM.audio.currentTime / DOM.audio.duration) * 100);
                if (DOM.seekBarNowPlaying) {
                    DOM.seekBarNowPlaying.max = DOM.audio.duration;
                    DOM.seekBarNowPlaying.value = DOM.audio.currentTime;
                    updateRangeFill(DOM.seekBarNowPlaying);
                }
            }
            updateTrackTimeLabels(DOM.audio.currentTime, DOM.audio.duration);
            updatePlayback();
            if ('mediaSession' in navigator && !DOM.audio.paused) {
                navigator.mediaSession.playbackState = 'playing';
            }
            if ('mediaSession' in navigator && typeof navigator.mediaSession.setPositionState === 'function') {
                try {
                    navigator.mediaSession.setPositionState({
                        duration: DOM.audio.duration || 0,
                        position: DOM.audio.currentTime || 0,
                        playbackRate: DOM.audio.playbackRate || 1
                    });
                } catch (e) {}
            }
            updateAndroidMediaSession(currentPlaylist[currentIndex] || null);
        });

        DOM.audio.addEventListener('timeupdate', function () {
            if (DOM.progressWrapper && DOM.progressWrapper.classList.contains('seeking')) return;
            if (isFinite(DOM.audio.duration)) updateSeekUI((DOM.audio.currentTime / DOM.audio.duration) * 100);
            if (DOM.seekBarNowPlaying && isFinite(DOM.audio.duration)) {
                DOM.seekBarNowPlaying.max = DOM.audio.duration;
                DOM.seekBarNowPlaying.value = DOM.audio.currentTime;
                updateRangeFill(DOM.seekBarNowPlaying);
            }
            updateTrackTimeLabels(DOM.audio.currentTime, DOM.audio.duration);
            if ('mediaSession' in navigator && typeof navigator.mediaSession.setPositionState === 'function') {
                try {
                    navigator.mediaSession.setPositionState({
                        duration: DOM.audio.duration || 0,
                        position: DOM.audio.currentTime || 0,
                        playbackRate: DOM.audio.playbackRate || 1
                    });
                } catch (e) {}
            }
            var now = Date.now();
            if (now - lastAndroidMediaUpdateAt >= 5000) {
                lastAndroidMediaUpdateAt = now;
                updateAndroidMediaSession(currentPlaylist[currentIndex] || null);
            }
        });

        DOM.audio.addEventListener('ended', function () {
            trackSourceChanging = true;
            if (isLooping) {
                DOM.audio.currentTime = 0;
                safePlay(DOM.audio);
            } else {
                playSong(currentIndex + 1, undefined, undefined, true);
            }
        });

        DOM.audio.addEventListener('play', function () {
            var song = currentPlaylist[currentIndex];
            if (song && recordedPlaybackSessionId !== playbackSessionId) {
                recordedPlaybackSessionId = playbackSessionId;
                recordListeningHistory(song);
            }
            if (song && autoAdvanceNotificationSessionId === playbackSessionId) {
                autoAdvanceNotificationSessionId = -1;
                showNowPlayingNotification(song, playbackSessionId);
            }
            playbackRequested = true;
            updateTrayPlaybackState(true);
            trackSourceChanging = false;
            trackSourceChangeId++;
            initAudioEngine();
            if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
            updatePlayback();
            updatePlayPauseButtons();
            if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'playing';
            updateAndroidMediaSession(currentPlaylist[currentIndex] || null);
        });

        DOM.audio.addEventListener('pause', function () {
            if (trackSourceChanging) return;
            playbackRequested = false;
            updateTrayPlaybackState(false);
            updatePlayPauseButtons();
            if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'paused';
            updateAndroidMediaSession(currentPlaylist[currentIndex] || null);
        });

        DOM.audio.addEventListener('error', function () {
            trackSourceChanging = false;
            trackSourceChangeId++;
        });
    }

    if (DOM.searchInput) {
        bindLiveSlider(DOM.searchInput, function (e) {
            if (currentPage !== 0 && e.target.value.trim().length > 0 && !isWidgetApp()) goToPage(0);
            var q = e.target.value.toLowerCase();
            var searchResults = allSongs.filter(function (s) {
                return s.title.toLowerCase().indexOf(q) !== -1 || s.artist.toLowerCase().indexOf(q) !== -1;
            });
            renderList(searchResults);
        });
    }

    var navLinks = document.querySelectorAll('.sidebar-link');
    for (var i = 0; i < navLinks.length; i++) {
        navLinks[i].addEventListener('click', function () {
            goToPage(Number(this.getAttribute('data-page')));
        });
    }

    if (DOM.sidebarPlaylistList) {
        DOM.sidebarPlaylistList.addEventListener('click', function (e) {
            var createButton = e.target.closest('.sidebar-create-playlist');
            if (createButton) {
                e.preventDefault();
                e.stopPropagation();
                var bounds = createButton.getBoundingClientRect();
                openCreatePlaylistMenu(bounds.left, bounds.bottom);
                return;
            }
            var link = e.target.closest('.sidebar-playlist-link');
            if (link) openPlaylistDetail(link.getAttribute('data-name'));
        });

        DOM.sidebarPlaylistList.addEventListener('contextmenu', function (e) {
            var link = e.target.closest('.sidebar-playlist-link');
            if (!link) return;
            e.preventDefault();
            e.stopPropagation();
            showPlaylistContextMenu(e.pageX, e.pageY, link.getAttribute('data-name'));
        });
    }

    if (DOM.btnCreatePlaylistPage) {
        DOM.btnCreatePlaylistPage.addEventListener('click', function (e) {
            e.stopPropagation();
            var bounds = DOM.btnCreatePlaylistPage.getBoundingClientRect();
            openCreatePlaylistMenu(bounds.left, bounds.bottom);
        });
    }

    if (DOM.sidebarToggle && DOM.appLayout) {
        DOM.sidebarToggle.addEventListener('click', function () {
            if (window.matchMedia && window.matchMedia('(max-width: 760px)').matches) {
                restoreSidebarState();
                return;
            }
            var isCollapsed = DOM.appLayout.classList.toggle('sidebar-collapsed');
            var icon = DOM.sidebarToggle.querySelector('.material-symbols-rounded');
            var label = isCollapsed ? 'Expand sidebar' : 'Collapse sidebar';
            DOM.sidebarToggle.setAttribute('aria-label', label);
            DOM.sidebarToggle.title = label;
            if (icon) icon.textContent = isCollapsed ? 'left_panel_open' : 'left_panel_close';
            localStorage.setItem('draySidebarCollapsed', String(isCollapsed));
        });
        window.addEventListener('resize', restoreSidebarState);
    }

    if (DOM.btnFavorite) {
        DOM.btnFavorite.addEventListener('click', function () {
            if (currentIndex < 0 || !currentPlaylist[currentIndex]) return;

            var song = currentPlaylist[currentIndex];
            var url = song.url;
            var idx = favoriteUrls.indexOf(url);

            var cards = document.querySelectorAll('.song-card');
            cards.forEach(function (card) {
                if (card.getAttribute('data-url') === url) {
                    var star = card.querySelector('.star-btn');
                    if (star) {
                        if (idx === -1) star.classList.add('fav-active');
                        else star.classList.remove('fav-active');
                    }
                }
            });

            if (idx === -1) {
                favoriteUrls.push(url);
                DOM.btnFavorite.classList.add('fav-active');
                if (DOM.menuBtnFavorite) DOM.menuBtnFavorite.classList.add('fav-active');
            } else {
                favoriteUrls.splice(idx, 1);
                DOM.btnFavorite.classList.remove('fav-active');
                if (DOM.menuBtnFavorite) DOM.menuBtnFavorite.classList.remove('fav-active');
            }

            saveFavorites();
            syncSongOffline(url);

            if (currentPage === 1) renderFavorites();
            if (currentPage === HOME_PAGE_INDEX) homeNeedsRefresh = true;
        });
    }

    if (DOM.btnAddToPlaylist) {
        DOM.btnAddToPlaylist.addEventListener('click', function (e) {
            e.stopPropagation();
            if (!isFullApp) return;
            if (currentIndex < 0 || !currentPlaylist[currentIndex]) return;
            var bounds = this.getBoundingClientRect();
            if (!bounds.width && DOM.btnOverflowMenu) bounds = DOM.btnOverflowMenu.getBoundingClientRect();
            showSongContextMenu(bounds.left, bounds.top, currentPlaylist[currentIndex]);
        });
    }

    if (DOM.btnDownloadSong) {
        DOM.btnDownloadSong.addEventListener('click', downloadCurrentSong);
    }

    if (DOM.btnOverflowMenu) {
        DOM.btnOverflowMenu.addEventListener('click', function (e) {
            e.stopPropagation();
            if (DOM.contextMenu.classList.contains('show')) {
                hideContextMenu();
                return;
            }
            var bounds = DOM.btnOverflowMenu.getBoundingClientRect();
            showOverflowContextMenu(bounds.right, bounds.top);
        });
    }

    if (DOM.btnShareSong) {
        DOM.btnShareSong.addEventListener('click', shareCurrentSong);
    }

    DOM.menuBtnShareSong.addEventListener('click', function () {
        hideContextMenu();
        DOM.btnShareSong.click();
    });

    DOM.menuBtnAddToPlaylist.addEventListener('click', function () {
        hideContextMenu();
        DOM.btnAddToPlaylist.click();
    });

    DOM.menuBtnPlayInDesktop.addEventListener('click', function () {
        hideContextMenu();
        DOM.btnPlayInDesktop.click();
    });

    DOM.menuBtnStopPlayback.addEventListener('click', function () {
        hideContextMenu();
        DOM.btnStop.click();
    });

    DOM.menuBtnDownloadSong.addEventListener('click', function () {
        hideContextMenu();
        DOM.btnDownloadSong.click();
    });

    if (DOM.shareWithTimestamp) {
        DOM.shareWithTimestamp.checked = false;
        if (DOM.shareTimestampField) DOM.shareTimestampField.hidden = true;
        if (DOM.shareTimestampInput) DOM.shareTimestampInput.disabled = true;
        DOM.shareWithTimestamp.addEventListener('change', function () {
            var includeTimestamp = DOM.shareWithTimestamp.checked;
            if (DOM.shareTimestampField) DOM.shareTimestampField.hidden = !includeTimestamp;
            if (DOM.shareTimestampInput) {
                DOM.shareTimestampInput.disabled = !includeTimestamp || DOM.shareWithTimestamp.disabled;
                if (includeTimestamp) {
                    var currentTime = DOM.audio && Number.isFinite(DOM.audio.currentTime) ? DOM.audio.currentTime : 0;
                    DOM.shareTimestampInput.value = formatTrackTime(currentTime);
                }
            }
        });
    }

    if (DOM.btnPlayInDesktop) {
        DOM.btnPlayInDesktop.addEventListener('click', function () {
            var song = currentPlaylist[currentIndex];
            if (!song) return;
            pauseAudio();
            if (desktopLaunchMenuTimeout) clearTimeout(desktopLaunchMenuTimeout);
            desktopLaunchMenuTimeout = setTimeout(function () {
                showDesktopLaunchContextMenu();
            }, 3000);
            window.location.href = 'draymusic://song?title=' + encodeURIComponent(song.title || '');
        });
    }

    if (DOM.btnCloseDesktopLaunchNotice && DOM.contextMenu) {
        DOM.btnCloseDesktopLaunchNotice.addEventListener('click', function () {
            hideContextMenu();
        });
    }

    if (DOM.btnStop) {
        DOM.btnStop.addEventListener('click', function () {
            stopCurrentSong();
        });
    }

    DOM.menuBtnLoop.addEventListener('click', function () {
        DOM.btnLoop.click();
        hideContextMenu();
    });

    DOM.menuBtnEQ.addEventListener('click', function () {
        goToPage(3);
        hideContextMenu();
    });

    DOM.menuBtnStop.addEventListener('click', function () {
        DOM.btnStop.click();
        hideContextMenu();
    });

    DOM.menuBtnFavorite.addEventListener('click', function () {
        DOM.btnFavorite.click();
        hideContextMenu();
    });

    DOM.menuBtnVolume.addEventListener('click', function () {
        DOM.btnVolume.click();
        hideContextMenu();
    });

    document.addEventListener('click', function (e) {
        var insideContextMenu = DOM.contextMenu && DOM.contextMenu.contains(e.target);
        var insideRenameMenu = DOM.renamePlaylistMenu && DOM.renamePlaylistMenu.contains(e.target);
        var insideCreateMenu = DOM.createPlaylistMenu && DOM.createPlaylistMenu.contains(e.target);
        var onSongOrPlaylist = e.target.closest('.song-card') || e.target.closest('.playlist-card');
        if (!insideContextMenu && !insideRenameMenu && !insideCreateMenu && !onSongOrPlaylist) {
            hideContextMenu();
            hideRenamePlaylistMenu();
            hideCreatePlaylistMenu();
        }
    });

    if (DOM.btnRemoveSongFromPlaylist) {
        DOM.btnRemoveSongFromPlaylist.addEventListener('click', function () {
            if (activeTargetPlaylist && activeTargetSong) {
                removeSongFromPlaylist(activeTargetPlaylist, activeTargetSong.url);
                hideContextMenu();
            }
        });
    }

    if (DOM.btnCreatePlaylist && DOM.newPlaylistInput) {
        DOM.btnCreatePlaylist.addEventListener('click', function () {
            var name = DOM.newPlaylistInput.value.trim();
            if (name && !userPlaylists[name]) {
                userPlaylists[name] = activeTargetSong ? [activeTargetSong.url] : [];
                savePlaylists();
                if (activeTargetSong) {
                    syncSongOffline(activeTargetSong.url);
                }
                renderPlaylists();
                DOM.newPlaylistInput.value = '';
                hideContextMenu();
            }
        });
    }

    if (DOM.btnRenamePlaylist) {
        DOM.btnRenamePlaylist.addEventListener('click', function () {
            openRenamePlaylistMenu();
        });
    }

    if (DOM.btnCancelRenamePlaylist) {
        DOM.btnCancelRenamePlaylist.addEventListener('click', function () {
            hideRenamePlaylistMenu();
            activeTargetPlaylist = null;
        });
    }

    if (DOM.btnConfirmRenamePlaylist) {
        DOM.btnConfirmRenamePlaylist.addEventListener('click', commitPlaylistRename);
    }

    if (DOM.renamePlaylistInput) {
        DOM.renamePlaylistInput.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                commitPlaylistRename();
            } else if (e.key === 'Escape') {
                hideRenamePlaylistMenu();
                activeTargetPlaylist = null;
            }
        });
    }

    if (DOM.btnCancelCreatePlaylist) {
        DOM.btnCancelCreatePlaylist.addEventListener('click', hideCreatePlaylistMenu);
    }

    if (DOM.btnConfirmCreatePlaylist) {
        DOM.btnConfirmCreatePlaylist.addEventListener('click', commitCreatePlaylist);
    }

    if (DOM.createPlaylistMenuInput) {
        DOM.createPlaylistMenuInput.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                commitCreatePlaylist();
            } else if (e.key === 'Escape') {
                hideCreatePlaylistMenu();
            }
        });
    }

    if (DOM.btnDeletePlaylist) {
        DOM.btnDeletePlaylist.addEventListener('click', function () {
            if (activeTargetPlaylist) {
                var activePlaylistPage = getActivePlaylistPage();
                if (activePlaylistPage && activePlaylistPage.getAttribute('data-playlist') === activeTargetPlaylist) {
                    goToPage(2);
                }
                var songsInDeletedPlaylist = userPlaylists[activeTargetPlaylist] || [];
                delete userPlaylists[activeTargetPlaylist];
                savePlaylists();

                songsInDeletedPlaylist.forEach(function (url) {
                    syncSongOffline(url);
                });

                renderPlaylists();
                hideContextMenu();
            }
        });
    }

    bindLiveSlider(DOM.speedSlider, updatePlayback);
    if (DOM.preservePitch) DOM.preservePitch.addEventListener('change', updatePlayback);

    bindLiveSlider(DOM.drySlider, function (e) { if (dryGain) dryGain.gain.value = e.target.value; });
    bindLiveSlider(DOM.wetSlider, function (e) { if (wetGain) wetGain.gain.value = e.target.value; });

    for (var i = 0; i < 10; i++) {
        (function (index) {
            var slider = document.getElementById('eqSlider' + index);
            bindLiveSlider(slider, function (e) {
                if (filters[index]) filters[index].gain.value = e.target.value;
            });
        })(i);
    }

    var settingsControls = getAudioSettingsControls();
    for (var j = 0; j < settingsControls.length; j++) {
        settingsControls[j].addEventListener('input', saveAudioSettings);
        settingsControls[j].addEventListener('change', saveAudioSettings);
        if (settingsControls[j].type === 'range') {
            settingsControls[j].addEventListener('input', updateSliderPercentages);
            settingsControls[j].addEventListener('change', updateSliderPercentages);
        }
    }
    var resetEffectsButton = document.getElementById('btnResetEq');
    if (resetEffectsButton) {
        resetEffectsButton.addEventListener('click', resetAudioEffects);
    }

    if (DOM.colorModeSelect) {
        DOM.colorModeSelect.addEventListener('change', function () {
            try {
                localStorage.setItem('drayColorMode', DOM.colorModeSelect.value);
            } catch (e) {}
            updateSystemThemeClass(systemThemeQuery);
        });
    }

    if (DOM.closeToTrayToggle) {
        DOM.closeToTrayToggle.addEventListener('change', function () {
            try {
                localStorage.setItem('drayCloseToTray', String(DOM.closeToTrayToggle.checked));
            } catch (e) {}
            if (window.api && window.api.setCloseToTray) {
                window.api.setCloseToTray(DOM.closeToTrayToggle.checked);
            }
        });
    }
}

function isOnline() {
    return internetAvailability === null ? navigator.onLine : internetAvailability;
}

function setInternetAvailability(available) {
    if (internetAvailability === available) return;
    var activeSong = currentPlaylist[currentIndex];
    connectivityPlaybackSnapshot = activeSong ? {
        url: activeSong.url,
        currentTime: DOM.audio.currentTime,
        wasPlaying: playbackRequested && !DOM.audio.paused
    } : null;
    internetAvailability = available;
    if (available) loadMusic();
    else loadOfflineLibrary();
}

function checkInternetAvailability(force) {
    if (document.visibilityState === 'hidden') return;
    if (connectivityProbe) {
        if (!force) return;
        var previousProbe = connectivityProbe;
        connectivityProbe = null;
        previousProbe.abort();
    }

    var probe = new XMLHttpRequest();
    connectivityProbe = probe;
    function finish(available) {
        if (connectivityProbe !== probe) return;
        connectivityProbe = null;
        setInternetAvailability(available);
    }

    probe.open('HEAD', MUSIC_CATALOG_URL + '?connectivityCheck=' + Date.now(), true);
    probe.timeout = 5000;
    probe.onload = function () {
        finish(probe.status >= 200 && probe.status < 300);
    };
    probe.onerror = function () { finish(false); };
    probe.ontimeout = function () { finish(false); };
    probe.onabort = function () { finish(false); };
    try {
        probe.send();
    } catch (error) {
        console.error('Could not check music catalogue connectivity:', error);
        finish(false);
    }
}

function bootMusic() {
    openOfflineDB(function () {
        if (internetAvailability === false) loadOfflineLibrary();
        checkInternetAvailability(true);
    });
}

(function () {
    var menu = document.getElementById('contextMenu');
    if (!menu) return;

    var backdrop = document.createElement('div');
    backdrop.id = 'contextMenuBackdrop';
    backdrop.className = 'context-menu-backdrop';
    menu.parentNode.insertBefore(backdrop, menu);

    function closeMenuAnimation() {
        menu.classList.remove('show');
        var renameMenu = document.getElementById('renamePlaylistMenu');
        if (renameMenu) {
            renameMenu.classList.remove('show');
            renameMenu.style.display = 'none';
        }
        var createMenu = document.getElementById('createPlaylistMenu');
        if (createMenu) {
            createMenu.classList.remove('show');
            createMenu.style.display = 'none';
        }
        backdrop.classList.remove('show');
    }

    backdrop.addEventListener('click', closeMenuAnimation);
    window.addEventListener('resize', repositionOpenContextMenu);

    var observer = new MutationObserver(function () {
        var activeSubmenu = document.querySelector('.context-submenu.show');
        if (activeSubmenu) {
            menu.style.display = '';
            menu.classList.remove('show');
            backdrop.classList.add('show');
            return;
        }
        if (menu.style.display && menu.style.display !== 'none') {
            menu.style.display = '';
            menu.classList.add('show');
            backdrop.classList.add('show');
        } else if (menu.style.display === 'none') {
            menu.style.display = '';
            closeMenuAnimation();
        }
    });

    observer.observe(menu, { attributes: true, attributeFilter: ['style'] });
})();

if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', repositionOpenContextMenu);
    window.visualViewport.addEventListener('scroll', repositionOpenContextMenu);
}

restoreAudioSettings();
updateAllRangeFills();
restoreSidebarState();
renderSidebarPlaylists();
registerAndroidMediaSessionActions();
goToPage(isWidgetApp() ? 0 : HOME_PAGE_INDEX);
bindEvents();
bindLyricsEvents();
setPlayerControlsDisabled(document.body.classList.contains('no-song'));
updateMediaSession(null);
bootMusic();
window.setInterval(function () { checkInternetAvailability(false); }, 10000);
document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') checkInternetAvailability(true);
});
registerNativeBackButton();