document.addEventListener('DOMContentLoaded', () => {
    const toastContainer = document.getElementById('toast-container');

    function showToast(message, type = 'info') {
        if (!toastContainer) return;
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        toastContainer.appendChild(toast);
        setTimeout(() => toast.remove(), 3200);
    }

    function safeReadJSON(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch {
            return fallback;
        }
    }

    // --- Theme Toggle ---
    const themeToggle = document.getElementById('theme-toggle');
    const savedTheme = localStorage.getItem('disasteraware_theme') || 'light';
    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        if (themeToggle) themeToggle.textContent = '☀️';
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            const next = isDark ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', next);
            try { localStorage.setItem('disasteraware_theme', next); } catch {}
            themeToggle.textContent = next === 'dark' ? '☀️' : '🌙';
        });
    }

    // --- Sticky Header & Adaptive Mobile Drawer ---
    const header = document.querySelector('.site-header');
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const drawerClose = document.getElementById('drawer-close');
    const mainNav = document.getElementById('main-nav');
    const navScrim = document.getElementById('nav-scrim');

    window.addEventListener('scroll', () => {
        if (header) header.classList.toggle('scrolled', window.scrollY > 24);
    }, { passive: true });

    function setDrawerOpen(open) {
        if (!mainNav || !menuToggle) return;
        mainNav.classList.toggle('active', open);
        if (navScrim) navScrim.classList.toggle('active', open);
        menuToggle.setAttribute('aria-expanded', String(open));
        document.body.style.overflow = open ? 'hidden' : '';
    }

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            setDrawerOpen(!mainNav.classList.contains('active'));
        });
        if (drawerClose) drawerClose.addEventListener('click', () => setDrawerOpen(false));
        if (navScrim) navScrim.addEventListener('click', () => setDrawerOpen(false));
        mainNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => setDrawerOpen(false));
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && mainNav.classList.contains('active')) {
                setDrawerOpen(false);
                menuToggle.focus();
            }
        });
    }

    // --- Weather Integration ---
    const locationEl = document.getElementById('location');
    const tempEl = document.getElementById('temperature');
    const windEl = document.getElementById('wind-speed');
    const humidityEl = document.getElementById('humidity');
    const conditionEl = document.getElementById('weather-condition');
    const riskBanner = document.getElementById('weather-risk');
    const citySelect = document.getElementById('city-select');
    const gpsWeatherBtn = document.getElementById('gps-weather-btn');

    async function loadWeather(lat, lon, label) {
        if (!window.DisasterWeather) return;
        if (locationEl) locationEl.textContent = label;
        const result = await window.DisasterWeather.fetchByCoords(lat, lon, label);

        if (!result.ok) {
            if (conditionEl) conditionEl.textContent = 'Unavailable';
            if (riskBanner) {
                riskBanner.className = 'weather-risk-banner elevated';
                riskBanner.textContent = 'Weather service unreachable. Check connection and try again.';
            }
            return;
        }

        const w = result.data;
        if (locationEl) locationEl.textContent = w.location;
        if (tempEl) tempEl.textContent = `${w.temperature}°C`;
        if (windEl) windEl.textContent = `${w.windSpeed} km/h`;
        if (humidityEl) humidityEl.textContent = `${w.humidity}%`;
        if (conditionEl) conditionEl.textContent = w.condition;

        if (riskBanner) {
            riskBanner.className = `weather-risk-banner${w.elevatedRisk ? ' elevated' : ''}`;
            riskBanner.textContent = w.elevatedRisk
                ? 'Elevated weather advisory: monitor local alerts and avoid low-lying areas.'
                : 'Weather conditions are currently stable for this area.';
        }
    }

    if (citySelect && window.DisasterWeather) {
        citySelect.addEventListener('change', () => {
            const city = window.DisasterWeather.CITIES[citySelect.value];
            if (city) loadWeather(city.lat, city.lon, city.name);
        });
    }

    if (gpsWeatherBtn) {
        gpsWeatherBtn.addEventListener('click', () => {
            if (!('geolocation' in navigator)) {
                showToast('Geolocation is not supported by this browser.', 'error');
                return;
            }
            showToast('Detecting local weather...');
            navigator.geolocation.getCurrentPosition(
                (pos) => loadWeather(pos.coords.latitude, pos.coords.longitude, 'Your Location'),
                () => showToast('Location access denied. Showing selected city.', 'error'),
                { timeout: 10000 }
            );
        });
    }

    if (window.DisasterWeather) {
        const defaultCity = window.DisasterWeather.CITIES.mumbai;
        loadWeather(defaultCity.lat, defaultCity.lon, defaultCity.name);
    }

    // --- Filterable Alerts ---
    const filterButtons = document.querySelectorAll('.pill-btn[data-filter]');
    const alertItems = document.querySelectorAll('.alert-item[data-severity]');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            filterButtons.forEach(b => {
                const isSelected = b === btn;
                b.classList.toggle('active', isSelected);
                b.setAttribute('aria-pressed', String(isSelected));
            });

            alertItems.forEach(item => {
                const sev = item.getAttribute('data-severity');
                item.classList.toggle('hidden-alert', filter !== 'all' && sev !== filter);
            });
        });
    });

    // --- Notifications & Email Subscription ---
    const enableNotificationsBtn = document.getElementById('enable-notifications');
    const emailForm = document.getElementById('email-form');
    const emailInput = document.getElementById('email-input');

    if (enableNotificationsBtn) {
        enableNotificationsBtn.addEventListener('click', () => {
            if (emailForm) emailForm.classList.toggle('hidden');
            if ('Notification' in window && Notification.permission !== 'granted') {
                Notification.requestPermission().then(permission => {
                    if (permission === 'granted') {
                        new Notification('DisasterAware', {
                            body: 'Browser emergency alerts are now enabled.',
                        });
                        showToast('Browser alerts enabled.', 'success');
                    }
                });
            }
        });
    }

    if (emailForm && emailInput) {
        emailForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const val = emailInput.value.trim();
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
                showToast('Enter a valid email address (e.g. name@example.com).', 'error');
                emailInput.focus();
                return;
            }
            try { localStorage.setItem('disasteraware_alert_email', val); } catch {}
            emailInput.value = '';
            emailForm.classList.add('hidden');
            showToast(`Subscribed ${val} to alert updates.`, 'success');
        });
    }

    // --- Leaflet Map & Location Sharing ---
    const mapEl = document.getElementById('map');
    const getLocationBtn = document.getElementById('get-location-btn');
    const locationInfoEl = document.getElementById('location-info');
    const sharePanel = document.getElementById('share-section');
    const shareLinkInput = document.getElementById('share-link');
    const copyLinkBtn = document.getElementById('copy-link-btn');
    const whatsappBtn = document.getElementById('whatsapp-share-btn');
    const emailShareBtn = document.getElementById('email-share-btn');

    let map = null;
    let marker = null;

    if (mapEl && typeof L !== 'undefined') {
        map = L.map('map').setView([19.076, 72.8777], 5);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors',
            maxZoom: 19,
        }).addTo(map);
    }

    if (getLocationBtn) {
        getLocationBtn.addEventListener('click', () => {
            if (!('geolocation' in navigator)) {
                showToast('Geolocation is not supported by this browser.', 'error');
                return;
            }
            getLocationBtn.disabled = true;
            getLocationBtn.textContent = 'Locating...';

            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;
                    const mapsUrl = `https://www.google.com/maps?q=${latitude},${longitude}`;
                    if (locationInfoEl) {
                        locationInfoEl.textContent = `Coordinates: ${latitude.toFixed(5)}, ${longitude.toFixed(5)}`;
                    }
                    if (map) {
                        map.setView([latitude, longitude], 15);
                        if (marker) map.removeLayer(marker);
                        marker = L.marker([latitude, longitude]).addTo(map)
                            .bindPopup('Your current location').openPopup();
                    }
                    if (shareLinkInput) shareLinkInput.value = mapsUrl;
                    if (sharePanel) sharePanel.classList.add('visible');
                    getLocationBtn.disabled = false;
                    getLocationBtn.textContent = 'Update my location';
                    showToast('Location pinned on map.', 'success');
                },
                (err) => {
                    getLocationBtn.disabled = false;
                    getLocationBtn.textContent = 'Get my location';
                    showToast(err.message || 'Location access denied. Enable GPS to share.', 'error');
                },
                { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
            );
        });
    }

    if (copyLinkBtn && shareLinkInput) {
        copyLinkBtn.addEventListener('click', async () => {
            if (!shareLinkInput.value) return;
            try {
                await navigator.clipboard.writeText(shareLinkInput.value);
                showToast('Location link copied.', 'success');
            } catch {
                shareLinkInput.select();
                document.execCommand('copy');
                showToast('Location link copied.', 'success');
            }
        });
    }

    if (whatsappBtn && shareLinkInput) {
        whatsappBtn.addEventListener('click', () => {
            if (!shareLinkInput.value) return;
            window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent('My current location: ' + shareLinkInput.value)}`, '_blank', 'noopener');
        });
    }

    if (emailShareBtn && shareLinkInput) {
        emailShareBtn.addEventListener('click', () => {
            if (!shareLinkInput.value) return;
            window.location.href = `mailto:?subject=${encodeURIComponent('My Current Location - DisasterAware')}&body=${encodeURIComponent('Here is my current location:\n' + shareLinkInput.value)}`;
        });
    }

    // --- Interactive Preparedness Checklist ---
    const checkInputs = document.querySelectorAll('.check-item input[type="checkbox"]');
    const progressFill = document.getElementById('prep-progress-fill');
    const progressLabel = document.getElementById('prep-progress-label');

    function updateChecklistProgress() {
        if (!checkInputs.length) return;
        const checkedCount = Array.from(checkInputs).filter(cb => cb.checked).length;
        const pct = Math.round((checkedCount / checkInputs.length) * 100);
        if (progressFill) progressFill.style.width = `${pct}%`;
        if (progressLabel) progressLabel.textContent = `${pct}% ready (${checkedCount} of ${checkInputs.length})`;
    }

    const savedChecks = safeReadJSON('disasteraware_checklist', {});
    checkInputs.forEach(cb => {
        if (savedChecks[cb.id]) {
            cb.checked = true;
            cb.closest('.check-item')?.classList.add('checked');
        }
        cb.addEventListener('change', () => {
            cb.closest('.check-item')?.classList.toggle('checked', cb.checked);
            savedChecks[cb.id] = cb.checked;
            try { localStorage.setItem('disasteraware_checklist', JSON.stringify(savedChecks)); } catch {}
            updateChecklistProgress();
        });
    });
    updateChecklistProgress();

    // --- One-Tap "I'm Safe" & SOS Family Broadcast ---
    const CONTACTS_KEY = 'disasteraware_trusted_contacts';
    const contactForm = document.getElementById('contact-form');
    const contactNameInput = document.getElementById('contact-name');
    const contactPhoneInput = document.getElementById('contact-phone');
    const contactChipsEl = document.getElementById('contact-chips');
    const btnImSafe = document.getElementById('btn-im-safe');
    const btnSendSos = document.getElementById('btn-send-sos');
    const btnCopyBroadcast = document.getElementById('btn-copy-broadcast');

    let trustedContacts = safeReadJSON(CONTACTS_KEY, []);
    if (!Array.isArray(trustedContacts)) trustedContacts = [];

    function renderContacts() {
        if (!contactChipsEl) return;
        contactChipsEl.innerHTML = '';
        trustedContacts.forEach((c, idx) => {
            const chip = document.createElement('span');
            chip.className = 'contact-chip';
            const label = document.createElement('span');
            label.textContent = `${c.name} (${c.phone})`;
            const removeBtn = document.createElement('button');
            removeBtn.type = 'button';
            removeBtn.setAttribute('aria-label', `Remove ${c.name}`);
            removeBtn.textContent = '✕';
            removeBtn.addEventListener('click', () => {
                trustedContacts.splice(idx, 1);
                try { localStorage.setItem(CONTACTS_KEY, JSON.stringify(trustedContacts)); } catch {}
                renderContacts();
            });
            chip.appendChild(label);
            chip.appendChild(removeBtn);
            contactChipsEl.appendChild(chip);
        });
    }

    if (contactForm && contactNameInput && contactPhoneInput) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (trustedContacts.length >= 3) {
                showToast('Maximum 3 trusted contacts allowed.', 'error');
                return;
            }
            const name = contactNameInput.value.trim();
            const phone = contactPhoneInput.value.replace(/[^\d+]/g, '');
            if (name.length < 1 || phone.length < 7) {
                showToast('Enter a valid name and phone number.', 'error');
                return;
            }
            trustedContacts.push({ name, phone });
            try { localStorage.setItem(CONTACTS_KEY, JSON.stringify(trustedContacts)); } catch {}
            contactNameInput.value = '';
            contactPhoneInput.value = '';
            renderContacts();
            showToast(`Added ${name} to trusted contacts.`, 'success');
        });
    }

    function buildStatusMessage(kind) {
        const loc = shareLinkInput?.value ? ` My location: ${shareLinkInput.value}` : '';
        return kind === 'sos'
            ? `SOS! I need emergency assistance.${loc}`
            : `I'm safe and checking in via DisasterAware.${loc}`;
    }

    function sendBroadcast(kind) {
        const msg = buildStatusMessage(kind);
        if (trustedContacts.length === 0) {
            window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
            showToast('Opening WhatsApp to choose a recipient.', 'info');
            return;
        }
        // Open WhatsApp to primary contact (and copy message for easy paste to others)
        const primaryPhone = trustedContacts[0].phone.replace(/^\+/, '');
        if (navigator.clipboard) {
            navigator.clipboard.writeText(msg).catch(() => {});
        }
        window.open(`https://api.whatsapp.com/send?phone=${encodeURIComponent(primaryPhone)}&text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
        showToast(
            kind === 'sos'
                ? `Opening SOS message for ${trustedContacts[0].name}.`
                : `Opening "I'm Safe" message for ${trustedContacts[0].name}.`,
            kind === 'sos' ? 'error' : 'success'
        );
    }

    if (btnImSafe) btnImSafe.addEventListener('click', () => sendBroadcast('safe'));
    if (btnSendSos) btnSendSos.addEventListener('click', () => sendBroadcast('sos'));
    if (btnCopyBroadcast) {
        btnCopyBroadcast.addEventListener('click', async () => {
            const msg = buildStatusMessage('safe');
            try {
                await navigator.clipboard.writeText(msg);
                showToast('Safety status message copied.', 'success');
            } catch {
                showToast(msg, 'info');
            }
        });
    }
    renderContacts();

    // --- First-Aid & Disaster Quick-Action Guides ---
    const guideTabs = document.querySelectorAll('.guide-tabs .pill-btn[data-guide]');
    const guidePanel = document.getElementById('guide-panel');
    let activeGuideKey = 'earthquake';

    const GUIDE_LABELS = {
        en: { dos: 'Do immediately', donts: 'Avoid' },
        hi: { dos: 'तुरंत करें', donts: 'बचें' },
        mr: { dos: 'तात्काळ करा', donts: 'टाळा' },
    };

    function renderGuide(guideKey, lang) {
        if (!guidePanel || !window.DisasterI18n) return;
        const guideObj = window.DisasterI18n.GUIDES_DATA[guideKey];
        if (!guideObj) return;
        const content = guideObj[lang] || guideObj.en;
        const labels = GUIDE_LABELS[lang] || GUIDE_LABELS.en;

        guidePanel.innerHTML = '';
        const h3 = document.createElement('h3');
        h3.textContent = content.title;

        const cols = document.createElement('div');
        cols.className = 'guide-columns';

        const doCol = document.createElement('div');
        const doTitle = document.createElement('div');
        doTitle.className = 'guide-col-title dos';
        doTitle.textContent = labels.dos;
        const doList = document.createElement('ol');
        doList.className = 'guide-list';
        content.dos.forEach((step) => {
            const li = document.createElement('li');
            li.textContent = step;
            doList.appendChild(li);
        });
        doCol.appendChild(doTitle);
        doCol.appendChild(doList);

        const dontCol = document.createElement('div');
        const dontTitle = document.createElement('div');
        dontTitle.className = 'guide-col-title donts';
        dontTitle.textContent = labels.donts;
        const dontList = document.createElement('ul');
        dontList.className = 'guide-list';
        content.donts.forEach((step) => {
            const li = document.createElement('li');
            li.textContent = step;
            dontList.appendChild(li);
        });
        dontCol.appendChild(dontTitle);
        dontCol.appendChild(dontList);

        cols.appendChild(doCol);
        cols.appendChild(dontCol);
        guidePanel.appendChild(h3);
        guidePanel.appendChild(cols);
    }

    guideTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            activeGuideKey = tab.getAttribute('data-guide') || 'earthquake';
            guideTabs.forEach((t) => {
                const selected = t === tab;
                t.classList.toggle('active', selected);
                t.setAttribute('aria-selected', String(selected));
            });
            const currentLang = langSelect?.value || 'en';
            renderGuide(activeGuideKey, currentLang);
        });
    });

    // --- Multi-Language Support (EN / HI / MR) ---
    const langSelect = document.getElementById('lang-select');
    const savedLang = localStorage.getItem('disasteraware_lang') || 'en';
    if (langSelect) {
        langSelect.value = savedLang;
        langSelect.addEventListener('change', () => {
            const lang = langSelect.value;
            try { localStorage.setItem('disasteraware_lang', lang); } catch {}
            if (window.DisasterI18n) window.DisasterI18n.applyLanguage(lang);
            renderGuide(activeGuideKey, lang);
        });
    }
    if (window.DisasterI18n) {
        window.DisasterI18n.applyLanguage(savedLang);
    }
    renderGuide(activeGuideKey, savedLang);
});
