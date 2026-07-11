// --- Data Management (LocalStorage) ---
const STORAGE_KEY = 'cografya_maps';

function loadMaps() {
    const data = localStorage.getItem(STORAGE_KEY);
    let maps = data ? JSON.parse(data) : [];
    
    // Check if default map exists
    const hasDefault = maps.some(m => m.id === 'default-milli-parklar-v2');
    
    if (!hasDefault) {
        maps = maps.filter(m => m.id !== 'default-milli-parklar');
        
        const defaultMap = {
            id: 'default-milli-parklar-v2',
            title: 'Türkiye Milli Parkları',
            points: [
            {
                        "name": "Abant Gölü Millî Parkı",
                        "lat": 40.8374,
                        "lng": 31.4879
                    },
            {
                        "name": "Ağrı Dağı Millî Parkı",
                        "lat": 39.6442,
                        "lng": 43.1618
                    },
            {
                        "name": "Akdağ Millî Parkı",
                        "lat": 38.7274,
                        "lng": 30.58
                    },
            {
                        "name": "Aladağlar Millî Parkı",
                        "lat": 36.8636,
                        "lng": 35.2556
                    },
            {
                        "name": "Altınbeşik Mağarası Millî Parkı",
                        "lat": 36.7613,
                        "lng": 30.7375
                    },
            {
                        "name": "Altındere Vadisi Millî Parkı",
                        "lat": 40.8813,
                        "lng": 39.6346
                    },
            {
                        "name": "Başkomutan Tarihî Millî Parkı",
                        "lat": 38.6086,
                        "lng": 30.6104
                    },
            {
                        "name": "Beydağları Sahil Millî Parkı",
                        "lat": 36.7536,
                        "lng": 30.7265
                    },
            {
                        "name": "Beyşehir Gölü Millî Parkı",
                        "lat": 37.7622,
                        "lng": 32.5969
                    },
            {
                        "name": "Boğazköy-Alacahöyük Millî Parkı",
                        "lat": 40.4136,
                        "lng": 34.9383
                    },
            {
                        "name": "Botan Vadisi Millî Parkı",
                        "lat": 38.0717,
                        "lng": 41.8614
                    },
            {
                        "name": "Derebucak Çamlık Mağaraları Millî Parkı",
                        "lat": 37.9702,
                        "lng": 32.391
                    },
            {
                        "name": "Dilek Yarımadası-Büyük Menderes Deltası Millî Parkı",
                        "lat": 37.9294,
                        "lng": 27.9859
                    },
            {
                        "name": "Divriği Millî Parkı",
                        "lat": 39.691,
                        "lng": 36.9869
                    },
            {
                        "name": "Gala Gölü Millî Parkı",
                        "lat": 41.6937,
                        "lng": 26.701
                    },
            {
                        "name": "Geben Vadisi Millî Parkı",
                        "lat": 37.6722,
                        "lng": 37.0312
                    },
            {
                        "name": "Güllük Dağı Millî Parkı",
                        "lat": 36.7694,
                        "lng": 30.7943
                    },
            {
                        "name": "Hatila Vadisi Millî Parkı",
                        "lat": 41.2371,
                        "lng": 41.8482
                    },
            {
                        "name": "Honaz Dağı Millî Parkı",
                        "lat": 37.7944,
                        "lng": 29.0569
                    },
            {
                        "name": "Ilgaz Dağı Millî Parkı",
                        "lat": 40.7494,
                        "lng": 33.5301
                    },
            {
                        "name": "İğneada Longoz Ormanları Millî Parkı",
                        "lat": 41.7148,
                        "lng": 27.2336
                    },
            {
                        "name": "İstiklâl Yolu Tarihî Millî Parkı",
                        "lat": 39.8761,
                        "lng": 32.7684
                    },
            {
                        "name": "Kaçkar Dağları Millî Parkı",
                        "lat": 41.2426,
                        "lng": 41.7343
                    },
            {
                        "name": "Karagöl-Sahara Millî Parkı",
                        "lat": 41.1865,
                        "lng": 41.8395
                    },
            {
                        "name": "Karatepe-Aslantaş Millî Parkı",
                        "lat": 37.1002,
                        "lng": 36.1811
                    },
            {
                        "name": "Kazdağı Millî Parkı",
                        "lat": 39.5885,
                        "lng": 27.9594
                    },
            {
                        "name": "Kızıldağ Millî Parkı",
                        "lat": 37.6499,
                        "lng": 30.5787
                    },
            {
                        "name": "Kop Dağı Müdafaası Tarihî Millî Parkı",
                        "lat": 40.1702,
                        "lng": 40.341
                    },
            {
                        "name": "Kovada Gölü Millî Parkı",
                        "lat": 37.841,
                        "lng": 30.5363
                    },
            {
                        "name": "Köprülü Kanyon Millî Parkı",
                        "lat": 36.7853,
                        "lng": 30.8134
                    },
            {
                        "name": "Kuşcenneti Millî Parkı",
                        "lat": 39.7584,
                        "lng": 27.9944
                    },
            {
                        "name": "Küre Dağları Millî Parkı",
                        "lat": 41.5476,
                        "lng": 32.1916
                    },
            {
                        "name": "Malazgirt Meydan Muharebesi Tarihî Millî Parkı",
                        "lat": 38.858,
                        "lng": 41.4421
                    },
            {
                        "name": "Marmaris Millî Parkı",
                        "lat": 37.1831,
                        "lng": 28.2754
                    },
            {
                        "name": "Munzur Vadisi Millî Parkı",
                        "lat": 39.1748,
                        "lng": 39.4712
                    },
            {
                        "name": "Nemrut Dağı Millî Parkı",
                        "lat": 37.6601,
                        "lng": 38.2488
                    },
            {
                        "name": "Nene Hatun Tarihî Millî Parkı",
                        "lat": 39.8893,
                        "lng": 41.2126
                    },
            {
                        "name": "Sakarya Meydan Muharebesi Tarihî Millî Parkı",
                        "lat": 39.7985,
                        "lng": 32.941
                    },
            {
                        "name": "Saklıkent Millî Parkı",
                        "lat": 36.8455,
                        "lng": 30.8394
                    },
            {
                        "name": "Sarıçalı Dağı Millî Parkı",
                        "lat": 40.0103,
                        "lng": 32.9415
                    },
            {
                        "name": "Sarıkamış-Allahuekber Dağları Millî Parkı",
                        "lat": 39.9641,
                        "lng": 41.23
                    },
            {
                        "name": "Soğuksu Millî Parkı",
                        "lat": 39.8647,
                        "lng": 32.758
                    },
            {
                        "name": "Spil Dağı Millî Parkı",
                        "lat": 38.5653,
                        "lng": 27.1224
                    },
            {
                        "name": "Sultansazlığı Millî Parkı",
                        "lat": 38.747,
                        "lng": 35.3514
                    },
            {
                        "name": "Tek Tek Dağları Millî Parkı",
                        "lat": 37.2564,
                        "lng": 38.9199
                    },
            {
                        "name": "Troya Tarihî Millî Parkı",
                        "lat": 40.123,
                        "lng": 26.3452
                    },
            {
                        "name": "Uludağ Millî Parkı",
                        "lat": 40.0627,
                        "lng": 29.1494
                    },
            {
                        "name": "Yedigöller Millî Parkı",
                        "lat": 40.8101,
                        "lng": 31.5861
                    },
            {
                        "name": "Yozgat Çamlığı Millî Parkı",
                        "lat": 39.8625,
                        "lng": 34.8579
                    }
        ]
        };
        maps.unshift(defaultMap);
        saveMaps(maps);
    }
    
    return maps;
}

function saveMaps(maps) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(maps));
}

// --- Application State ---
const app = {
    maps: [],
    currentMapId: null,
    editorMap: null,
    quizMap: null,
    editorMarkers: [], // format: { lat, lng, name, leafletMarker }
    
    // Quiz State
    quizMode: 1, // 1: Type name, 2: Click point
    quizPoints: [],
    currentQuestionIndex: 0,
    score: 0,
    activeQuizMarker: null,

    // API Data
    provincesData: [],

    init() {
        this.maps = loadMaps();
        this.renderDashboard();
        this.setupEventListeners();
        this.initMaps();
        this.fetchProvinces();
    },

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        document.getElementById(screenId).classList.add('active');
        
        if (screenId === 'editor-screen' && this.editorMap) {
            setTimeout(() => this.editorMap.invalidateSize(), 100);
        }
        if (screenId === 'quiz-screen' && this.quizMap) {
            setTimeout(() => this.quizMap.invalidateSize(), 100);
        }

        if (screenId === 'dashboard-screen') {
            this.renderDashboard();
        }
    },

    setupEventListeners() {
        document.getElementById('btn-new-map').addEventListener('click', () => {
            this.startMapEditor();
        });

        document.getElementById('btn-save-map').addEventListener('click', () => {
            this.saveCurrentMap();
        });

        document.getElementById('btn-submit-answer').addEventListener('click', () => {
            this.checkQuizTextAnswer();
        });

        document.getElementById('quiz-answer-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.checkQuizTextAnswer();
        });

        // Dropdown Events
        document.getElementById('province-select').addEventListener('change', (e) => {
            this.onProvinceChange(e.target.value);
        });

        document.getElementById('btn-add-location').addEventListener('click', () => {
            this.addLocationFromDropdown();
        });
    },

    // --- API & Dropdowns ---
    fetchProvinces() {
        try {
            if (typeof PROVINCES_DATA === 'undefined') {
                console.error("PROVINCES_DATA bulunamadı.");
                return;
            }
            
            // Sort alphabetically
            this.provincesData = PROVINCES_DATA.sort((a, b) => a.name.localeCompare(b.name, 'tr'));
            
            const provinceSelect = document.getElementById('province-select');
            provinceSelect.innerHTML = '<option value="">İl Seçiniz...</option>';
            
            this.provincesData.forEach((prov, index) => {
                const opt = document.createElement('option');
                opt.value = index; // Store index for easy lookup
                opt.textContent = prov.name;
                provinceSelect.appendChild(opt);
            });
        } catch (error) {
            console.error("İller yüklenemedi:", error);
        }
    },

    onProvinceChange(provIndex) {
        const districtSelect = document.getElementById('district-select');
        districtSelect.innerHTML = '<option value="">Önce İl Seçiniz</option>';
        
        if (provIndex === "") {
            districtSelect.disabled = true;
            return;
        }

        const province = this.provincesData[provIndex];
        if (province && province.districts) {
            // Sort districts alphabetically
            const districts = province.districts.sort((a, b) => a.name.localeCompare(b.name, 'tr'));
            
            districtSelect.innerHTML = '<option value="">İlçe Seçiniz (Opsiyonel)...</option>';
            districts.forEach(dist => {
                const opt = document.createElement('option');
                opt.value = dist.name;
                opt.textContent = dist.name;
                districtSelect.appendChild(opt);
            });
            districtSelect.disabled = false;
        }
    },

    async addLocationFromDropdown() {
        const provIndex = document.getElementById('province-select').value;
        const districtName = document.getElementById('district-select').value;
        let locationName = document.getElementById('location-name-input').value.trim();

        if (provIndex === "") {
            alert("Lütfen önce bir İl seçin!");
            return;
        }

        const province = this.provincesData[provIndex];
        const btn = document.getElementById('btn-add-location');
        btn.textContent = "Ekleniyor...";
        btn.disabled = true;

        let lat = province.coordinates.latitude;
        let lng = province.coordinates.longitude;
        let displayName = province.name;

        if (districtName !== "") {
            displayName = districtName + ", " + province.name;
            // Try to geocode the district
            try {
                const q = encodeURIComponent(`${districtName}, ${province.name}, Turkey`);
                const res = await fetch(`https://nominatim.openstreetmap.org/search?q=${q}&format=json&limit=1`);
                const geo = await res.json();
                if (geo && geo.length > 0) {
                    lat = parseFloat(geo[0].lat);
                    lng = parseFloat(geo[0].lon);
                }
            } catch (err) {
                console.warn("Geocoding failed, using province coordinates.", err);
            }
        }

        btn.textContent = "Konumu Ekle";
        btn.disabled = false;

        // Use custom name if provided
        if (locationName !== "") {
            displayName = locationName;
        }

        this.addMarkerToEditor(lat, lng, displayName);
        
        // Reset inputs
        document.getElementById('province-select').value = '';
        document.getElementById('district-select').innerHTML = '<option value="">Önce İl Seçiniz</option>';
        document.getElementById('district-select').disabled = true;
        document.getElementById('location-name-input').value = '';
    },

    // --- Leaflet Maps Initialization ---
    initMaps() {
        // Turkey Bounds
        const turkeyBounds = L.latLngBounds(
            L.latLng(35.5, 25.5), // SouthWest
            L.latLng(42.5, 45.0)  // NorthEast
        );

        const mapOptions = {
            center: [39.0, 35.0],
            zoom: 6,
            minZoom: 6,
            maxBounds: turkeyBounds,
            maxBoundsViscosity: 1.0
        };

        const tileUrl = 'https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png';
        const tileOptions = {
            attribution: '&copy; CARTO',
            subdomains: 'abcd',
            maxZoom: 10
        };

        this.editorMap = L.map('editor-map', mapOptions);
        L.tileLayer(tileUrl, tileOptions).addTo(this.editorMap);
        this.editorMap.on('click', (e) => {
            const name = prompt("Bu yerin adı nedir?");
            if (name && name.trim() !== "") {
                this.addMarkerToEditor(e.latlng.lat, e.latlng.lng, name.trim());
            }
        });

        this.quizMap = L.map('quiz-map', { ...mapOptions, zoomControl: false });
        L.tileLayer(tileUrl, tileOptions).addTo(this.quizMap);

        // Apply Clipping Mask
        this.applyClippingMask(this.editorMap);
        this.applyClippingMask(this.quizMap);
    },

    applyClippingMask(map) {
        if (typeof TURKEY_MASK_GEOJSON === 'undefined') return;

        // Build inverted polygon to mask everything outside Turkey
        const worldCoords = [
            [-90, -180],
            [90, -180],
            [90, 180],
            [-90, 180],
            [-90, -180]
        ];

        // We convert GeoJSON MultiPolygon coordinates to Leaflet LatLng arrays
        const turkeyFeatures = TURKEY_MASK_GEOJSON.features;
        if (!turkeyFeatures || turkeyFeatures.length === 0) return;

        const allHoles = [];
        turkeyFeatures.forEach(feature => {
            if (feature.geometry.type === 'MultiPolygon') {
                feature.geometry.coordinates.forEach(polygon => {
                    // Outer ring of each polygon is a hole in the world map
                    const hole = polygon[0].map(coord => [coord[1], coord[0]]); // GeoJSON is [lng, lat], Leaflet is [lat, lng]
                    allHoles.push(hole);
                });
            } else if (feature.geometry.type === 'Polygon') {
                const hole = feature.geometry.coordinates[0].map(coord => [coord[1], coord[0]]);
                allHoles.push(hole);
            }
        });

        const maskCoordinates = [worldCoords, ...allHoles];

        L.polygon(maskCoordinates, {
            color: '#f8fafc', // Same as background or white
            fillColor: '#f8fafc', // Mask color
            fillOpacity: 1, // Completely opaque outside Turkey
            stroke: false,
            interactive: false // Don't block clicks on the mask
        }).addTo(map);

        // Add a subtle border to Turkey
        L.geoJSON(TURKEY_MASK_GEOJSON, {
            style: {
                color: '#3b82f6',
                weight: 2,
                fill: false,
                interactive: false
            }
        }).addTo(map);
    },

    createCustomIcon(classes) {
        return L.divIcon({
            className: `custom-marker-container ${classes || ''}`,
            html: `<div class="custom-marker"></div>`,
            iconSize: [14, 14],
            iconAnchor: [7, 7]
        });
    },

    addMarkerToEditor(lat, lng, name) {
        const marker = L.marker([lat, lng], {
            icon: this.createCustomIcon()
        }).addTo(this.editorMap);
        
        const popupContent = document.createElement('div');
        popupContent.className = 'marker-editor-popup';
        popupContent.innerHTML = `
            <input type="text" class="edit-name-input" value="${name.replace(/"/g, '&quot;')}" style="width: 150px; margin-bottom: 5px; color: black;" />
            <br/>
            <button class="primary-btn update-btn" style="padding: 4px 8px; font-size: 0.8rem; margin-right: 5px;">Güncelle</button>
            <button class="danger-btn delete-btn" style="padding: 4px 8px; font-size: 0.8rem;">Sil</button>
        `;

        const markerObj = {
            lat: lat,
            lng: lng,
            name: name,
            leafletMarker: marker
        };
        this.editorMarkers.push(markerObj);

        popupContent.querySelector('.update-btn').addEventListener('click', () => {
            const newName = popupContent.querySelector('.edit-name-input').value.trim();
            if (newName) {
                markerObj.name = newName;
                marker.closePopup();
            }
        });

        popupContent.querySelector('.delete-btn').addEventListener('click', () => {
            if (confirm("Bu işareti silmek istiyor musunuz?")) {
                this.editorMap.removeLayer(marker);
                this.editorMarkers = this.editorMarkers.filter(m => m !== markerObj);
            }
        });

        marker.bindPopup(popupContent);
        this.editorMap.panTo([lat, lng]);
    },

    // --- Dashboard ---
    renderDashboard() {
        const list = document.getElementById('map-list');
        list.innerHTML = '';

        if (this.maps.length === 0) {
            list.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #94a3b8;">Henüz harita oluşturmadınız.</p>';
            return;
        }

        this.maps.forEach(map => {
            const card = document.createElement('div');
            card.className = 'map-card';
            card.innerHTML = `
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <h3>${map.title}</h3>
                    <button class="back-btn" style="padding: 2px 8px; font-size: 0.8rem; border-color: #64748b; color: #94a3b8;" onclick="app.renameMap('${map.id}')">✎ İsim</button>
                </div>
                <p>${map.points.length} işaretli yer</p>
                <div class="map-card-actions" style="margin-bottom: 0.25rem;">
                    <button class="success-btn" style="background-color: #10b981; width: 100%;" onclick="app.startQuiz('${map.id}', 3)">📖 Öğren</button>
                </div>
                <div class="map-card-actions">
                    <button class="primary-btn" onclick="app.startQuiz('${map.id}', 1)">Test 1</button>
                    <button class="success-btn" onclick="app.startQuiz('${map.id}', 2)">Test 2</button>
                </div>
                <div class="map-card-actions" style="margin-top: 0.25rem;">
                    <button class="primary-btn" style="background-color: #64748b;" onclick="app.editMap('${map.id}')">Düzenle</button>
                    <button class="danger-btn" onclick="app.deleteMap('${map.id}')">Sil</button>
                </div>
            `;
            list.appendChild(card);
        });
    },

    renameMap(id) {
        const mapData = this.maps.find(m => m.id === id);
        if (!mapData) return;

        const newTitle = prompt("Haritanın yeni adını girin:", mapData.title);
        if (newTitle && newTitle.trim() !== "") {
            mapData.title = newTitle.trim();
            saveMaps(this.maps);
            this.renderDashboard();
        }
    },

    deleteMap(id) {
        if (confirm('Bu haritayı silmek istediğinize emin misiniz?')) {
            this.maps = this.maps.filter(m => m.id !== id);
            saveMaps(this.maps);
            this.renderDashboard();
        }
    },

    // --- Editor ---
    startMapEditor() {
        this.currentMapId = Date.now().toString();
        document.getElementById('map-title-input').value = '';
        
        // Clear previous markers
        this.editorMarkers.forEach(m => this.editorMap.removeLayer(m.leafletMarker));
        this.editorMarkers = [];
        this.editorMap.setView([39.0, 35.0], 6);
        
        this.showScreen('editor-screen');
    },

    editMap(id) {
        const mapData = this.maps.find(m => m.id === id);
        if (!mapData) return;

        this.currentMapId = id;
        document.getElementById('map-title-input').value = mapData.title;

        // Clear previous markers
        this.editorMarkers.forEach(m => this.editorMap.removeLayer(m.leafletMarker));
        this.editorMarkers = [];

        // Add markers from existing map
        mapData.points.forEach(p => {
            this.addMarkerToEditor(p.lat, p.lng, p.name);
        });

        this.editorMap.setView([39.0, 35.0], 6);
        this.showScreen('editor-screen');
    },

    saveCurrentMap() {
        const title = document.getElementById('map-title-input').value.trim();
        if (!title) {
            alert("Lütfen haritaya bir isim verin!");
            return;
        }
        if (this.editorMarkers.length === 0) {
            alert("Lütfen haritaya en az bir yer ekleyin!");
            return;
        }

        const newMap = {
            id: this.currentMapId,
            title: title,
            points: this.editorMarkers.map(m => ({ lat: m.lat, lng: m.lng, name: m.name }))
        };

        const existingIndex = this.maps.findIndex(m => m.id === this.currentMapId);
        if (existingIndex >= 0) {
            this.maps[existingIndex] = newMap;
        } else {
            this.maps.push(newMap);
        }
        
        saveMaps(this.maps);
        
        this.showScreen('dashboard-screen');
    },

    // --- Quiz ---
    startQuiz(mapId, mode) {
        const mapData = this.maps.find(m => m.id === mapId);
        if (!mapData || mapData.points.length === 0) return;

        this.quizMode = mode;
        this.quizPoints = [...mapData.points].sort(() => Math.random() - 0.5);
        this.currentQuestionIndex = 0;
        this.score = 0;
        
        document.getElementById('quiz-score').textContent = '0';
        document.getElementById('quiz-total').textContent = this.quizPoints.length;
        document.getElementById('quiz-result-modal').classList.remove('active');
        document.getElementById('quiz-input-container').style.display = mode === 1 ? 'flex' : 'none';
        
        // Hide score container in learning mode (mode 3)
        const scoreContainer = document.querySelector('.score-container');
        if (scoreContainer) {
            scoreContainer.style.display = mode === 3 ? 'none' : 'block';
        }

        if (this.activeQuizMarker) {
            this.quizMap.removeLayer(this.activeQuizMarker);
        }
        this.quizMap.eachLayer((layer) => {
            if (layer instanceof L.Marker) this.quizMap.removeLayer(layer);
        });

        this.showScreen('quiz-screen');
        this.quizMap.setView([39.0, 35.0], 6);
        
        if (mode === 3) {
            this.loadLearningMode();
        } else {
            this.loadNextQuestion();
        }
    },

    loadLearningMode() {
        document.getElementById('quiz-question').textContent = "Öğrenme Modu: Yerlerin isimlerini görmek için işaretlere tıklayın.";
        
        this.quizMap.eachLayer((layer) => {
            if (layer instanceof L.Marker) this.quizMap.removeLayer(layer);
        });

        this.quizPoints.forEach(p => {
            const marker = L.marker([p.lat, p.lng], {
                icon: this.createCustomIcon()
            }).addTo(this.quizMap);
            
            // In learning mode, simply show a popup with the name
            marker.bindPopup(`<b>${p.name}</b>`);
            
            marker.on('click', () => {
                marker.openPopup();
                marker.setIcon(this.createCustomIcon('quiz-active'));
                setTimeout(() => {
                    marker.setIcon(this.createCustomIcon());
                }, 1500);
            });
        });
    },

    loadNextQuestion() {
        if (this.currentQuestionIndex >= this.quizPoints.length) {
            this.finishQuiz();
            return;
        }

        const point = this.quizPoints[this.currentQuestionIndex];

        if (this.quizMode === 1) {
            document.getElementById('quiz-question').textContent = "İşaretli yerin adı nedir?";
            const input = document.getElementById('quiz-answer-input');
            input.value = '';
            input.focus();

            if (this.activeQuizMarker) this.quizMap.removeLayer(this.activeQuizMarker);
            
            this.activeQuizMarker = L.marker([point.lat, point.lng], {
                icon: this.createCustomIcon('quiz-active')
            }).addTo(this.quizMap);
            
            this.quizMap.panTo([point.lat, point.lng]);

        } else if (this.quizMode === 2) {
            document.getElementById('quiz-question').textContent = `'${point.name}' nerede? Haritada tıklayın.`;
            
            this.quizMap.eachLayer((layer) => {
                if (layer instanceof L.Marker) this.quizMap.removeLayer(layer);
            });

            this.quizPoints.forEach(p => {
                const marker = L.marker([p.lat, p.lng], {
                    icon: this.createCustomIcon()
                }).addTo(this.quizMap);
                
                marker.on('click', () => this.checkQuizClickAnswer(p, marker));
            });
        }
    },

    checkQuizTextAnswer() {
        if (this.quizMode !== 1) return;
        
        const input = document.getElementById('quiz-answer-input');
        const answer = input.value.trim().toLowerCase();
        const currentPoint = this.quizPoints[this.currentQuestionIndex];
        
        if (answer === '') return;

        const isCorrect = answer === currentPoint.name.toLowerCase();
        this.activeQuizMarker.setIcon(this.createCustomIcon(isCorrect ? 'correct' : 'wrong'));
        
        if (isCorrect) {
            this.score++;
            document.getElementById('quiz-score').textContent = this.score;
        } else {
            this.activeQuizMarker.bindPopup(`Yanlış! Doğrusu: <b>${currentPoint.name}</b>`).openPopup();
        }

        this.currentQuestionIndex++;
        setTimeout(() => {
            if(this.activeQuizMarker) this.activeQuizMarker.closePopup();
            this.loadNextQuestion();
        }, isCorrect ? 1000 : 2500);
    },

    checkQuizClickAnswer(clickedPoint, marker) {
        if (this.quizMode !== 2) return;
        
        const correctPoint = this.quizPoints[this.currentQuestionIndex];
        const isCorrect = (clickedPoint.lat === correctPoint.lat && clickedPoint.lng === correctPoint.lng);

        this.quizMap.eachLayer((layer) => {
            if (layer instanceof L.Marker) layer.off('click');
        });

        marker.setIcon(this.createCustomIcon(isCorrect ? 'correct' : 'wrong'));

        if (isCorrect) {
            this.score++;
            document.getElementById('quiz-score').textContent = this.score;
        } else {
            this.quizMap.eachLayer((layer) => {
                if (layer instanceof L.Marker) {
                    const ll = layer.getLatLng();
                    if (ll.lat === correctPoint.lat && ll.lng === correctPoint.lng) {
                        layer.setIcon(this.createCustomIcon('correct quiz-active'));
                        layer.bindPopup("Doğru yer burası!").openPopup();
                    }
                }
            });
        }

        this.currentQuestionIndex++;
        setTimeout(() => {
            this.loadNextQuestion();
        }, isCorrect ? 1000 : 2500);
    },

    finishQuiz() {
        document.getElementById('final-score').textContent = `${this.score} / ${this.quizPoints.length}`;
        document.getElementById('quiz-result-modal').classList.add('active');
    }
};

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});
