// Application data
const destinations = [
    {"id": "ranchi", "name": "Ranchi", "x": 5, "y": 5, "type": "capital", "attractions": ["Rock Garden", "Tagore Hill", "Hatia Lake"]},
    {"id": "netarhat", "name": "Netarhat", "x": 3, "y": 3, "type": "hill_station", "attractions": ["Sunrise Point", "Netarhat School", "Magnolia Point"]},
    {"id": "betla", "name": "Betla National Park", "x": 2, "y": 4, "type": "wildlife", "attractions": ["Tiger Safari", "Elephant Rides", "Wildlife Photography"]},
    {"id": "khunti", "name": "Khunti", "x": 4, "y": 6, "type": "historical", "attractions": ["Ulihatu Village", "Birsa Munda Memorial"]},
    {"id": "dumka", "name": "Dumka", "x": 7, "y": 2, "type": "cultural", "attractions": ["Masanjore Dam", "Tribal Villages", "Lakshmi Temple"]},
    {"id": "hazaribagh", "name": "Hazaribagh", "x": 6, "y": 3, "type": "lake", "attractions": ["Hazaribagh Lake", "Canary Hill", "Konar Dam"]},
    {"id": "deoghar", "name": "Deoghar", "x": 8, "y": 1, "type": "religious", "attractions": ["Baba Baidyanath Temple", "Nandan Pahar", "Tapovan"]},
    {"id": "bokaro", "name": "Bokaro", "x": 6, "y": 6, "type": "industrial", "attractions": ["Bokaro Steel Plant", "Garga Dam", "Jawaharlal Nehru Park"]},
    {"id": "palamu", "name": "Palamu", "x": 1, "y": 2, "type": "fort", "attractions": ["Palamu Fort", "Palamu Tiger Reserve", "Betla Forest"]},
    {"id": "jamshedpur", "name": "Jamshedpur", "x": 8, "y": 7, "type": "industrial", "attractions": ["Tata Steel Plant", "Jubilee Park", "Dalma Hills"]}
];

const distances = [
    {"from": "ranchi", "to": "netarhat", "distance": 156, "time": "4h", "transport": ["bus", "taxi", "self_drive"]},
    {"from": "ranchi", "to": "khunti", "distance": 45, "time": "1.5h", "transport": ["bus", "taxi", "self_drive"]},
    {"from": "ranchi", "to": "hazaribagh", "distance": 90, "time": "2.5h", "transport": ["bus", "taxi", "train", "self_drive"]},
    {"from": "ranchi", "to": "bokaro", "distance": 130, "time": "3h", "transport": ["bus", "taxi", "train", "self_drive"]},
    {"from": "ranchi", "to": "jamshedpur", "distance": 135, "time": "3h", "transport": ["bus", "taxi", "train", "self_drive"]},
    {"from": "netarhat", "to": "betla", "distance": 25, "time": "1h", "transport": ["taxi", "self_drive"]},
    {"from": "netarhat", "to": "palamu", "distance": 70, "time": "2h", "transport": ["bus", "taxi", "self_drive"]},
    {"from": "betla", "to": "palamu", "distance": 45, "time": "1.5h", "transport": ["taxi", "self_drive"]},
    {"from": "dumka", "to": "deoghar", "distance": 68, "time": "2h", "transport": ["bus", "taxi", "self_drive"]},
    {"from": "dumka", "to": "hazaribagh", "distance": 85, "time": "2.5h", "transport": ["bus", "taxi", "self_drive"]},
    {"from": "hazaribagh", "to": "bokaro", "distance": 75, "time": "2h", "transport": ["bus", "taxi", "train", "self_drive"]},
    {"from": "bokaro", "to": "jamshedpur", "distance": 95, "time": "2.5h", "transport": ["bus", "taxi", "train", "self_drive"]},
    {"from": "khunti", "to": "betla", "distance": 120, "time": "3h", "transport": ["bus", "taxi", "self_drive"]},
    {"from": "deoghar", "to": "jamshedpur", "distance": 180, "time": "4h", "transport": ["bus", "taxi", "train", "self_drive"]}
];

const weatherData = [
    {"city": "ranchi", "temp": "28°C", "condition": "Partly Cloudy", "humidity": "65%", "wind": "12 km/h"},
    {"city": "netarhat", "temp": "22°C", "condition": "Cool & Pleasant", "humidity": "78%", "wind": "8 km/h"},
    {"city": "betla", "temp": "26°C", "condition": "Sunny", "humidity": "60%", "wind": "10 km/h"},
    {"city": "deoghar", "temp": "30°C", "condition": "Hot & Dry", "humidity": "45%", "wind": "15 km/h"},
    {"city": "jamshedpur", "temp": "32°C", "condition": "Hot", "humidity": "70%", "wind": "18 km/h"}
];

const guideServices = [
    {"location": "ranchi", "guides": 15, "languages": ["Hindi", "English", "Santali"], "price_range": "₹1500-3000/day"},
    {"location": "netarhat", "guides": 8, "languages": ["Hindi", "English"], "price_range": "₹1200-2500/day"},
    {"location": "betla", "guides": 12, "languages": ["Hindi", "English", "Mundari"], "price_range": "₹1800-3500/day"},
    {"location": "deoghar", "guides": 20, "languages": ["Hindi", "English", "Bengali"], "price_range": "₹1000-2000/day"}
];

// Application state
let appState = {
    origin: null,
    destination: null,
    animationSpeed: 500, // medium speed
    isAnimating: false,
    graph: {},
    shortestPath: [],
    pathDistance: 0,
    pathTime: '',
    nodesVisited: 0
};

// DOM elements
let originSelect, destinationSelect, findPathBtn, resetBtn, algorithmStatus, pathInfo, totalDistance, totalTime, nodesVisited, svgMap;

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    originSelect = document.getElementById('origin-select');
    destinationSelect = document.getElementById('destination-select');
    findPathBtn = document.getElementById('find-path-btn');
    resetBtn = document.getElementById('reset-btn');
    algorithmStatus = document.getElementById('algorithm-status');
    pathInfo = document.getElementById('path-info');
    totalDistance = document.getElementById('total-distance');
    totalTime = document.getElementById('total-time');
    nodesVisited = document.getElementById('nodes-visited');
    svgMap = document.getElementById('jharkhand-map');

    // Initialize components
    initializeMap();
    populateSelectors();
    setupEventListeners();
    buildGraph();
    setupTabs();
    
    console.log('Application initialized successfully');
});


// Map initialization
function initializeMap() {
    // Clear existing content
    svgMap.innerHTML = `
        <defs>
            <pattern id="grid" width="40" height="30" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 30" fill="none" stroke="rgba(94, 82, 64, 0.1)" stroke-width="1"/>
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
    `;

    // Add destination nodes
    destinations.forEach(dest => {
        const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        
        // Create circle node
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', dest.x * 40);
        circle.setAttribute('cy', dest.y * 30);
        circle.setAttribute('r', 8);
        circle.setAttribute('class', 'destination-node');
        circle.setAttribute('data-id', dest.id);
        circle.setAttribute('fill', '#5E8266');
        circle.setAttribute('stroke', '#ffffff');
        circle.setAttribute('stroke-width', '2');
        
        // Create label
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', dest.x * 40);
        text.setAttribute('y', dest.y * 30 - 12);
        text.setAttribute('class', 'node-label');
        text.textContent = dest.name;
        
        group.appendChild(circle);
        group.appendChild(text);
        svgMap.appendChild(group);
        
        // Add click handler
        circle.addEventListener('click', () => handleNodeClick(dest.id));
    });

    // Add connection lines
    drawConnections();
}

function drawConnections() {
    distances.forEach(conn => {
        const fromDest = destinations.find(d => d.id === conn.from);
        const toDest = destinations.find(d => d.id === conn.to);
        
        if (fromDest && toDest) {
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', fromDest.x * 40);
            line.setAttribute('y1', fromDest.y * 30);
            line.setAttribute('x2', toDest.x * 40);
            line.setAttribute('y2', toDest.y * 30);
            line.setAttribute('class', 'path-line');
            line.setAttribute('data-from', conn.from);
            line.setAttribute('data-to', conn.to);
            
            svgMap.insertBefore(line, svgMap.firstChild.nextSibling);
        }
    });
}

function populateSelectors() {
    // Clear existing options (except the first placeholder)
    originSelect.innerHTML = '<option value="">Select origin...</option>';
    destinationSelect.innerHTML = '<option value="">Select destination...</option>';
    
    // Add destination options
    destinations.forEach(dest => {
        // Create origin option
        const originOption = document.createElement('option');
        originOption.value = dest.id;
        originOption.textContent = dest.name;
        originSelect.appendChild(originOption);
        
        // Create destination option
        const destOption = document.createElement('option');
        destOption.value = dest.id;
        destOption.textContent = dest.name;
        destinationSelect.appendChild(destOption);
    });
    
    console.log('Selectors populated with', destinations.length, 'destinations');
}

function setupEventListeners() {
    if (originSelect) {
        originSelect.addEventListener('change', handleOriginChange);
    }
    
    if (destinationSelect) {
        destinationSelect.addEventListener('change', handleDestinationChange);
    }
    
    if (findPathBtn) {
        findPathBtn.addEventListener('click', function() {
            console.log('Find path button clicked');
            findShortestPath();
        });
    }
    
    if (resetBtn) {
        resetBtn.addEventListener('click', resetApplication);
    }
    
    // Speed control buttons
    document.querySelectorAll('.speed-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.speed-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            
            const speed = e.target.getAttribute('data-speed');
            switch(speed) {
                case 'slow': appState.animationSpeed = 800; break;
                case 'medium': appState.animationSpeed = 500; break;
                case 'fast': appState.animationSpeed = 200; break;
            }
            console.log('Animation speed changed to:', speed);
        });
    });
    
    console.log('Event listeners setup complete');
}

function buildGraph() {
    // Initialize graph with all destinations
    destinations.forEach(dest => {
        appState.graph[dest.id] = {};
    });
    
    // Add bidirectional edges
    distances.forEach(conn => {
        appState.graph[conn.from][conn.to] = conn.distance;
        appState.graph[conn.to][conn.from] = conn.distance;
    });
    
    console.log('Graph built with', Object.keys(appState.graph).length, 'nodes');
}

function handleNodeClick(nodeId) {
    console.log('Node clicked:', nodeId);
    if (!appState.origin) {
        setOrigin(nodeId);
        originSelect.value = nodeId;
    } else if (!appState.destination && nodeId !== appState.origin) {
        setDestination(nodeId);
        destinationSelect.value = nodeId;
    }
}

function handleOriginChange(e) {
    console.log('Origin changed to:', e.target.value);
    setOrigin(e.target.value);
}

function handleDestinationChange(e) {
    console.log('Destination changed to:', e.target.value);
    setDestination(e.target.value);
}

function setOrigin(nodeId) {
    // Clear previous origin
    if (appState.origin) {
        const prevNode = svgMap.querySelector(`[data-id="${appState.origin}"]`);
        if (prevNode) {
            prevNode.classList.remove('origin');
        }
    }
    
    appState.origin = nodeId;
    console.log('Origin set to:', nodeId);
    
    if (nodeId) {
        const node = svgMap.querySelector(`[data-id="${nodeId}"]`);
        if (node) {
            node.classList.add('origin');
            updateServiceInfo();
        }
    }
    
    updateFindButton();
}

function setDestination(nodeId) {
    // Clear previous destination
    if (appState.destination) {
        const prevNode = svgMap.querySelector(`[data-id="${appState.destination}"]`);
        if (prevNode) {
            prevNode.classList.remove('destination');
        }
    }
    
    appState.destination = nodeId;
    console.log('Destination set to:', nodeId);
    
    if (nodeId) {
        const node = svgMap.querySelector(`[data-id="${nodeId}"]`);
        if (node) {
            node.classList.add('destination');
            updateServiceInfo();
        }
    }
    
    updateFindButton();
}

function updateFindButton() {
    const shouldEnable = appState.origin && appState.destination && !appState.isAnimating;
    findPathBtn.disabled = !shouldEnable;
    console.log('Find button update:', {
        origin: appState.origin,
        destination: appState.destination,
        isAnimating: appState.isAnimating,
        enabled: shouldEnable
    });
}

// Dijkstra's Algorithm Implementation
async function findShortestPath() {
    if (!appState.origin || !appState.destination) {
        console.log('Cannot find path: origin or destination not set');
        return;
    }
    
    if (appState.origin === appState.destination) {
        updateAlgorithmStatus('Origin and destination are the same!');
        return;
    }
    
    console.log('Starting pathfinding from', appState.origin, 'to', appState.destination);
    
    appState.isAnimating = true;
    updateFindButton();
    
    // Clear previous path visualization
    svgMap.querySelectorAll('.destination-node').forEach(node => {
        const nodeId = node.getAttribute('data-id');
        if (nodeId !== appState.origin && nodeId !== appState.destination) {
            node.classList.remove('visited', 'exploring', 'shortest-path');
        }
    });
    
    svgMap.querySelectorAll('.path-line').forEach(line => {
        line.classList.remove('exploring', 'shortest-path');
    });
    
    // Initialize algorithm
    const distanceMap = {};
    const previous = {};
    const unvisited = new Set();
    
    // Set up initial distances
    destinations.forEach(dest => {
        distanceMap[dest.id] = dest.id === appState.origin ? 0 : Infinity;
        previous[dest.id] = null;
        unvisited.add(dest.id);
    });
    
    appState.nodesVisited = 0;
    updateAlgorithmStatus('Starting Dijkstra\'s algorithm...');
    
    // Main algorithm loop
    while (unvisited.size > 0) {
        // Find unvisited node with minimum distance
        let current = null;
        let minDistance = Infinity;
        
        for (let node of unvisited) {
            if (distanceMap[node] < minDistance) {
                minDistance = distanceMap[node];
                current = node;
            }
        }
        
        if (current === null || distanceMap[current] === Infinity) break;
        
        // Mark current node as exploring
        const currentNode = svgMap.querySelector(`[data-id="${current}"]`);
        if (current !== appState.origin && current !== appState.destination) {
            currentNode.classList.add('exploring');
        }
        
        const currentDest = destinations.find(d => d.id === current);
        updateAlgorithmStatus(`Exploring node: ${currentDest.name} (Distance: ${distanceMap[current]}km)`);
        
        await sleep(appState.animationSpeed);
        
        // Check neighbors
        for (let neighbor in appState.graph[current]) {
            if (!unvisited.has(neighbor)) continue;
            
            const alt = distanceMap[current] + appState.graph[current][neighbor];
            
            // Highlight the edge being explored
            const edge = svgMap.querySelector(`[data-from="${current}"][data-to="${neighbor}"], [data-from="${neighbor}"][data-to="${current}"]`);
            if (edge) {
                edge.classList.add('exploring');
                await sleep(appState.animationSpeed / 2);
                edge.classList.remove('exploring');
            }
            
            if (alt < distanceMap[neighbor]) {
                distanceMap[neighbor] = alt;
                previous[neighbor] = current;
                const neighborDest = destinations.find(d => d.id === neighbor);
                updateAlgorithmStatus(`Updated distance to ${neighborDest.name}: ${alt}km`);
                await sleep(appState.animationSpeed / 3);
            }
        }
        
        // Mark as visited
        unvisited.delete(current);
        appState.nodesVisited++;
        
        if (current !== appState.origin && current !== appState.destination) {
            currentNode.classList.remove('exploring');
            currentNode.classList.add('visited');
        }
        
        // Break if we reached destination
        if (current === appState.destination) break;
    }
    
    // Reconstruct path
    const path = [];
    let current = appState.destination;
    
    while (current !== null) {
        path.unshift(current);
        current = previous[current];
    }
    
    if (path[0] === appState.origin) {
        appState.shortestPath = path;
        appState.pathDistance = distanceMap[appState.destination];
        
        // Calculate total time
        let totalTime = 0;
        for (let i = 0; i < path.length - 1; i++) {
            const connection = distances.find(d => 
                (d.from === path[i] && d.to === path[i + 1]) ||
                (d.from === path[i + 1] && d.to === path[i])
            );
            if (connection) {
                totalTime += parseFloat(connection.time.replace('h', ''));
            }
        }
        appState.pathTime = totalTime.toFixed(1) + 'h';
        
        // Highlight shortest path
        await highlightShortestPath(path);
        
        // Update UI
        updatePathInfo();
        updateRouteDetails();
        updateTransportOptions();
        
        updateAlgorithmStatus(`Shortest path found! Distance: ${appState.pathDistance}km, Time: ${appState.pathTime}`);
    } else {
        updateAlgorithmStatus('No path found between selected locations');
    }
    
    appState.isAnimating = false;
    updateFindButton();
}

async function highlightShortestPath(path) {
    updateAlgorithmStatus('Highlighting shortest path...');
    
    // Clear any existing path markers
    clearPathMarkers();
    
    for (let i = 0; i < path.length - 1; i++) {
        const from = path[i];
        const to = path[i + 1];
        
        // Highlight node
        const node = svgMap.querySelector(`[data-id="${from}"]`);
        if (from !== appState.origin && from !== appState.destination) {
            node.classList.remove('visited');
            node.classList.add('shortest-path');
        }
        
        // Highlight edge
        const edge = svgMap.querySelector(`[data-from="${from}"][data-to="${to}"], [data-from="${to}"][data-to="${from}"]`);
        if (edge) {
            edge.classList.add('shortest-path');
        }
        
        // Add path markers for each segment
        await addPathMarkers(from, to, i + 1);
        
        await sleep(appState.animationSpeed / 2);
    }
    
    // Highlight final destination
    const finalNode = svgMap.querySelector(`[data-id="${path[path.length - 1]}"]`);
    if (path[path.length - 1] !== appState.destination) {
        finalNode.classList.add('shortest-path');
    }
}

function updateAlgorithmStatus(message) {
    algorithmStatus.innerHTML = `<p>${message}</p>`;
    
    // Update progress bar and current step
    const currentStep = document.getElementById('current-step');
    const progressFill = document.getElementById('progress-fill');
    
    if (currentStep) {
        currentStep.textContent = message;
    }
    
    // Update progress bar based on message content
    if (progressFill) {
        if (message.includes('Starting')) {
            progressFill.style.width = '10%';
        } else if (message.includes('Exploring')) {
            progressFill.style.width = '50%';
        } else if (message.includes('Highlighting')) {
            progressFill.style.width = '80%';
        } else if (message.includes('found') || message.includes('complete')) {
            progressFill.style.width = '100%';
        } else if (message.includes('Ready')) {
            progressFill.style.width = '0%';
        }
    }
}

function updatePathInfo() {
    pathInfo.classList.remove('hidden');
    totalDistance.textContent = appState.pathDistance + ' km';
    totalTime.textContent = appState.pathTime;
    nodesVisited.textContent = appState.nodesVisited;
}

function updateRouteDetails() {
    const routeDetails = document.getElementById('route-details');
    
    if (appState.shortestPath.length > 0) {
        let html = `
            <div class="route-summary">
                <h3>🛣️ Complete Route Analysis</h3>
                <div class="route-overview">
                    <div class="overview-item">
                        <span class="overview-label">Total Distance:</span>
                        <span class="overview-value">${appState.pathDistance} km</span>
                    </div>
                    <div class="overview-item">
                        <span class="overview-label">Total Time:</span>
                        <span class="overview-value">${appState.pathTime}</span>
                    </div>
                    <div class="overview-item">
                        <span class="overview-label">Route Segments:</span>
                        <span class="overview-value">${appState.shortestPath.length - 1}</span>
                    </div>
                </div>
            </div>
            <div class="route-steps">
        `;
        
        for (let i = 0; i < appState.shortestPath.length - 1; i++) {
            const from = destinations.find(d => d.id === appState.shortestPath[i]);
            const to = destinations.find(d => d.id === appState.shortestPath[i + 1]);
            const connection = distances.find(d => 
                (d.from === from.id && d.to === to.id) ||
                (d.from === to.id && d.to === from.id)
            );
            
            html += `
                <div class="route-step" onclick="showSegmentDetails('${from.id}', '${to.id}', ${JSON.stringify(connection).replace(/"/g, '&quot;')}, ${i + 1})">
                    <div class="step-number">${i + 1}</div>
                    <div class="step-content">
                        <strong>${from.name} → ${to.name}</strong>
                        <div class="step-distance">${connection.distance}km • ${connection.time}</div>
                        <div class="step-transport">
                            ${connection.transport.map(mode => getTransportIcon(mode)).join(' ')}
                        </div>
                    </div>
                    <div class="step-cost">
                        ₹${calculateCost(connection.distance, connection.transport[0])}
                    </div>
                </div>
            `;
        }
        
        html += `
            </div>
            <div class="route-actions">
                <p><em>💡 Click on any route segment above or on the map markers to see detailed transportation options!</em></p>
            </div>
        `;
        routeDetails.innerHTML = html;
    }
}

function updateTransportOptions() {
    const transportOptions = document.getElementById('transport-options');
    
    if (appState.shortestPath.length > 0) {
        const allTransportModes = new Set();
        
        // Collect available transport modes for the route
        for (let i = 0; i < appState.shortestPath.length - 1; i++) {
            const from = appState.shortestPath[i];
            const to = appState.shortestPath[i + 1];
            const connection = distances.find(d => 
                (d.from === from && d.to === to) ||
                (d.from === to && d.to === from)
            );
            
            if (connection) {
                connection.transport.forEach(mode => allTransportModes.add(mode));
            }
        }
        
        let html = '<div class="transport-grid">';
        allTransportModes.forEach(mode => {
            const icon = getTransportIcon(mode);
            html += `
                <div class="transport-option">
                    <div class="transport-icon">${icon}</div>
                    <div>${mode.replace('_', ' ').toUpperCase()}</div>
                </div>
            `;
        });
        html += '</div>';
        
        transportOptions.innerHTML = html;
    }
}

function getTransportIcon(mode) {
    const icons = {
        'bus': '🚌',
        'taxi': '🚕',
        'train': '🚂',
        'self_drive': '🚗'
    };
    return icons[mode] || '🚗';
}

function updateServiceInfo() {
    updateWeatherInfo();
    updateGuideInfo();
}

function updateWeatherInfo() {
    const weatherInfo = document.getElementById('weather-info');
    const locations = [appState.origin, appState.destination].filter(Boolean);
    
    if (locations.length > 0) {
        let html = '<div class="weather-grid">';
        locations.forEach(locationId => {
            const location = destinations.find(d => d.id === locationId);
            const weather = weatherData.find(w => w.city === locationId) || {
                temp: '25°C', condition: 'Pleasant', humidity: '60%', wind: '10 km/h'
            };
            
            html += `
                <div class="weather-card">
                    <h4>${location.name}</h4>
                    <div class="weather-details">
                        <div class="weather-item">
                            <span>Temperature:</span>
                            <span>${weather.temp}</span>
                        </div>
                        <div class="weather-item">
                            <span>Condition:</span>
                            <span>${weather.condition}</span>
                        </div>
                        <div class="weather-item">
                            <span>Humidity:</span>
                            <span>${weather.humidity}</span>
                        </div>
                        <div class="weather-item">
                            <span>Wind:</span>
                            <span>${weather.wind}</span>
                        </div>
                    </div>
                </div>
            `;
        });
        html += '</div>';
        weatherInfo.innerHTML = html;
    }
}

function updateGuideInfo() {
    const guideServicesEl = document.getElementById('guide-services');
    const locations = [appState.origin, appState.destination].filter(Boolean);
    
    if (locations.length > 0) {
        let html = '<div class="guide-grid">';
        locations.forEach(locationId => {
            const location = destinations.find(d => d.id === locationId);
            const guide = guideServices.find(g => g.location === locationId) || {
                guides: 5, languages: ['Hindi', 'English'], price_range: '₹1000-2000/day'
            };
            
            html += `
                <div class="guide-card">
                    <h4>${location.name}</h4>
                    <div class="guide-details">
                        <div><strong>Available Guides:</strong> ${guide.guides}</div>
                        <div><strong>Price Range:</strong> ${guide.price_range}</div>
                        <div><strong>Languages:</strong> ${guide.languages.join(', ')}</div>
                    </div>
                </div>
            `;
        });
        html += '</div>';
        guideServicesEl.innerHTML = html;
    }
}

function setupTabs() {
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const tabName = e.target.getAttribute('data-tab');
            
            // Update active tab button
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            
            // Update active tab content
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            document.getElementById(`${tabName}-tab`).classList.add('active');
        });
    });
}

function resetApplication() {
    // Clear state
    appState.origin = null;
    appState.destination = null;
    appState.shortestPath = [];
    appState.pathDistance = 0;
    appState.pathTime = '';
    appState.nodesVisited = 0;
    appState.isAnimating = false;
    
    // Clear selectors
    originSelect.value = '';
    destinationSelect.value = '';
    
    // Clear map classes
    svgMap.querySelectorAll('.destination-node').forEach(node => {
        node.classList.remove('origin', 'destination', 'visited', 'exploring', 'shortest-path');
    });
    
    svgMap.querySelectorAll('.path-line').forEach(line => {
        line.classList.remove('exploring', 'shortest-path');
    });
    
    // Clear path markers
    clearPathMarkers();
    
    // Clear UI
    pathInfo.classList.add('hidden');
    algorithmStatus.innerHTML = '<p>Select origin and destination to start pathfinding</p>';
    
    // Reset route details to welcome content
    document.getElementById('route-details').innerHTML = `
        <div class="welcome-content">
            <h3>🗺️ Smart Route Planning</h3>
            <p>Our advanced algorithm analyzes multiple factors to find the optimal route between destinations in Jharkhand:</p>
            
            <div class="features-grid">
                <div class="feature-item">
                    <div class="feature-icon">⚡</div>
                    <div class="feature-text">
                        <strong>Shortest Path</strong><br>
                        Dijkstra's algorithm finds the most efficient route
                    </div>
                </div>
                <div class="feature-item">
                    <div class="feature-icon">🚌</div>
                    <div class="feature-text">
                        <strong>Transport Options</strong><br>
                        Multiple transportation modes with cost estimates
                    </div>
                </div>
                <div class="feature-item">
                    <div class="feature-icon">⏱️</div>
                    <div class="feature-text">
                        <strong>Time Estimates</strong><br>
                        Realistic travel time calculations
                    </div>
                </div>
                <div class="feature-item">
                    <div class="feature-icon">💰</div>
                    <div class="feature-text">
                        <strong>Cost Analysis</strong><br>
                        Budget-friendly travel options
                    </div>
                </div>
            </div>
            
            <div class="instructions">
                <h4>📋 How to Use:</h4>
                <ol>
                    <li>Select your <strong>origin</strong> and <strong>destination</strong> from the dropdowns</li>
                    <li>Click <strong>"Find Shortest Path"</strong> to start the algorithm</li>
                    <li>Watch the interactive pathfinding process</li>
                    <li>Click on route markers to see detailed transportation options</li>
                    <li>Compare costs and choose your preferred transport mode</li>
                </ol>
            </div>
            
            <div class="sample-routes">
                <h4>🌟 All Available Routes:</h4>
                <div class="route-samples">
                    <div class="sample-route" onclick="selectSampleRoute('ranchi', 'netarhat')">Ranchi → Netarhat (156km, 4h)</div>
                    <div class="sample-route" onclick="selectSampleRoute('ranchi', 'khunti')">Ranchi → Khunti (45km, 1.5h)</div>
                    <div class="sample-route" onclick="selectSampleRoute('ranchi', 'hazaribagh')">Ranchi → Hazaribagh (90km, 2.5h)</div>
                    <div class="sample-route" onclick="selectSampleRoute('ranchi', 'bokaro')">Ranchi → Bokaro (130km, 3h)</div>
                    <div class="sample-route" onclick="selectSampleRoute('ranchi', 'jamshedpur')">Ranchi → Jamshedpur (135km, 3h)</div>
                    <div class="sample-route" onclick="selectSampleRoute('netarhat', 'betla')">Netarhat → Betla (25km, 1h)</div>
                    <div class="sample-route" onclick="selectSampleRoute('netarhat', 'palamu')">Netarhat → Palamu (70km, 2h)</div>
                    <div class="sample-route" onclick="selectSampleRoute('betla', 'palamu')">Betla → Palamu (45km, 1.5h)</div>
                    <div class="sample-route" onclick="selectSampleRoute('dumka', 'deoghar')">Dumka → Deoghar (68km, 2h)</div>
                    <div class="sample-route" onclick="selectSampleRoute('dumka', 'hazaribagh')">Dumka → Hazaribagh (85km, 2.5h)</div>
                    <div class="sample-route" onclick="selectSampleRoute('hazaribagh', 'bokaro')">Hazaribagh → Bokaro (75km, 2h)</div>
                    <div class="sample-route" onclick="selectSampleRoute('bokaro', 'jamshedpur')">Bokaro → Jamshedpur (95km, 2.5h)</div>
                    <div class="sample-route" onclick="selectSampleRoute('khunti', 'betla')">Khunti → Betla (120km, 3h)</div>
                    <div class="sample-route" onclick="selectSampleRoute('deoghar', 'jamshedpur')">Deoghar → Jamshedpur (180km, 4h)</div>
                </div>
            </div>
        </div>
    `;
    
    // Reset transport options to welcome content
    document.getElementById('transport-options').innerHTML = `
        <div class="transport-welcome">
            <h4>🚌 Transportation in Jharkhand</h4>
            <p>Discover the best transportation options for your journey across Jharkhand's beautiful destinations:</p>
            
            <div class="transport-types">
                <div class="transport-type">
                    <div class="transport-type-icon">🚌</div>
                    <div class="transport-type-info">
                        <h5>Public Bus (JSRTC)</h5>
                        <p><strong>Cost:</strong> ₹2/km | <strong>Availability:</strong> All routes</p>
                        <p><strong>Frequency:</strong> Every 30-60 minutes | <strong>Duration:</strong> Standard travel time</p>
                        <p>Jharkhand State Road Transport Corporation provides reliable, air-conditioned and non-AC buses with comfortable seating. Book online or at bus stations.</p>
                        <div class="transport-features">
                            <span class="feature-tag">Economical</span>
                            <span class="feature-tag">Regular Service</span>
                            <span class="feature-tag">Scenic Routes</span>
                        </div>
                    </div>
                </div>
                
                <div class="transport-type">
                    <div class="transport-type-icon">🚂</div>
                    <div class="transport-type-info">
                        <h5>Indian Railways</h5>
                        <p><strong>Cost:</strong> ₹1.5/km | <strong>Availability:</strong> Major routes only</p>
                        <p><strong>Classes:</strong> AC/Non-AC | <strong>Duration:</strong> Fastest option</p>
                        <p>Express and passenger trains connect major cities. Book through IRCTC website or railway stations. Includes sleeper and chair car options.</p>
                        <div class="transport-features">
                            <span class="feature-tag">Fastest</span>
                            <span class="feature-tag">Comfortable</span>
                            <span class="feature-tag">Reliable</span>
                        </div>
                    </div>
                </div>
                
                <div class="transport-type">
                    <div class="transport-type-icon">🚕</div>
                    <div class="transport-type-info">
                        <h5>Taxi & Cab Services</h5>
                        <p><strong>Cost:</strong> ₹12/km | <strong>Availability:</strong> All routes</p>
                        <p><strong>Types:</strong> Sedan/SUV | <strong>Duration:</strong> Direct route</p>
                        <p>Private taxi services, Ola, Uber, and local cab operators. Door-to-door service with professional drivers. Book via apps or call directly.</p>
                        <div class="transport-features">
                            <span class="feature-tag">Convenient</span>
                            <span class="feature-tag">Door-to-Door</span>
                            <span class="feature-tag">Flexible</span>
                        </div>
                    </div>
                </div>
                
                <div class="transport-type">
                    <div class="transport-type-icon">🚗</div>
                    <div class="transport-type-info">
                        <h5>Self Drive Car Rental</h5>
                        <p><strong>Cost:</strong> ₹8/km | <strong>Availability:</strong> Major cities</p>
                        <p><strong>Types:</strong> Hatchback/Sedan/SUV | <strong>Duration:</strong> Your pace</p>
                        <p>Rent from Zoomcar, Revv, or local agencies. Perfect for exploring multiple destinations. Includes fuel, insurance, and 24/7 support.</p>
                        <div class="transport-features">
                            <span class="feature-tag">Freedom</span>
                            <span class="feature-tag">Scenic Drives</span>
                            <span class="feature-tag">Multi-stop</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="transport-tips">
                <h5>💡 Travel Tips:</h5>
                <ul>
                    <li><strong>Book in advance</strong> for train and bus tickets during peak season</li>
                    <li><strong>Check weather conditions</strong> before planning road trips</li>
                    <li><strong>Carry cash</strong> as digital payments may not be available everywhere</li>
                    <li><strong>Plan for extra time</strong> during monsoon season (June-September)</li>
                </ul>
            </div>
            
            <div class="transport-note">
                <p><em>💡 Select origin and destination above to see specific transportation options and costs for your route!</em></p>
            </div>
        </div>
    `;
    
    document.getElementById('weather-info').innerHTML = '<p>Select locations to see weather information</p>';
    document.getElementById('guide-services').innerHTML = '<p>Select locations to see available guides</p>';
    
    updateFindButton();
    console.log('Application reset');
}

// Function to handle sample route selection
function selectSampleRoute(originId, destinationId) {
    // Set origin and destination
    setOrigin(originId);
    setDestination(destinationId);
    
    // Update selectors
    originSelect.value = originId;
    destinationSelect.value = destinationId;
    
    // Update algorithm status
    updateAlgorithmStatus('Route selected! Click "Find Shortest Path" to start pathfinding.');
    
    console.log('Sample route selected:', originId, '→', destinationId);
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Path marker functions
function addPathMarkers(fromId, toId, segmentNumber) {
    const fromDest = destinations.find(d => d.id === fromId);
    const toDest = destinations.find(d => d.id === toId);
    
    if (!fromDest || !toDest) return;
    
    // Calculate midpoint for the marker
    const midX = (fromDest.x + toDest.x) / 2 * 40;
    const midY = (fromDest.y + toDest.y) / 2 * 30;
    
    // Get connection details
    const connection = distances.find(d => 
        (d.from === fromId && d.to === toId) ||
        (d.from === toId && d.to === fromId)
    );
    
    if (!connection) return;
    
    // Create marker group
    const markerGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    markerGroup.setAttribute('class', 'path-marker');
    markerGroup.setAttribute('data-segment', segmentNumber);
    
    // Create marker circle
    const markerCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    markerCircle.setAttribute('cx', midX);
    markerCircle.setAttribute('cy', midY);
    markerCircle.setAttribute('r', 6);
    markerCircle.setAttribute('class', 'path-marker-circle');
    markerCircle.setAttribute('fill', '#FFD60A');
    markerCircle.setAttribute('stroke', '#1B4332');
    markerCircle.setAttribute('stroke-width', '2');
    
    // Create segment number
    const segmentText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    segmentText.setAttribute('x', midX);
    segmentText.setAttribute('y', midY + 2);
    segmentText.setAttribute('class', 'path-marker-text');
    segmentText.setAttribute('text-anchor', 'middle');
    segmentText.setAttribute('font-size', '10');
    segmentText.setAttribute('font-weight', 'bold');
    segmentText.setAttribute('fill', '#1B4332');
    segmentText.textContent = segmentNumber;
    
    // Create transport icon
    const transportIcon = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    transportIcon.setAttribute('x', midX);
    transportIcon.setAttribute('y', midY - 12);
    transportIcon.setAttribute('class', 'path-marker-transport');
    transportIcon.setAttribute('text-anchor', 'middle');
    transportIcon.setAttribute('font-size', '8');
    transportIcon.setAttribute('fill', '#D2001C');
    
    // Get primary transport mode
    const primaryTransport = connection.transport[0];
    transportIcon.textContent = getTransportIcon(primaryTransport);
    
    // Create distance label
    const distanceLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    distanceLabel.setAttribute('x', midX);
    distanceLabel.setAttribute('y', midY + 15);
    distanceLabel.setAttribute('class', 'path-marker-distance');
    distanceLabel.setAttribute('text-anchor', 'middle');
    distanceLabel.setAttribute('font-size', '8');
    distanceLabel.setAttribute('fill', '#666');
    distanceLabel.textContent = `${connection.distance}km`;
    
    // Add all elements to marker group
    markerGroup.appendChild(markerCircle);
    markerGroup.appendChild(segmentText);
    markerGroup.appendChild(transportIcon);
    markerGroup.appendChild(distanceLabel);
    
    // Add to map
    svgMap.appendChild(markerGroup);
    
    // Add click handler for marker details
    markerGroup.addEventListener('click', () => showSegmentDetails(fromId, toId, connection, segmentNumber));
}

function clearPathMarkers() {
    const existingMarkers = svgMap.querySelectorAll('.path-marker');
    existingMarkers.forEach(marker => marker.remove());
}

function showSegmentDetails(fromId, toId, connection, segmentNumber) {
    const fromDest = destinations.find(d => d.id === fromId);
    const toDest = destinations.find(d => d.id === toId);
    
    // Update route analysis with segment details
    const routeDetails = document.getElementById('route-details');
    routeDetails.innerHTML = `
        <div class="segment-details">
            <h3>📍 Route Segment ${segmentNumber}</h3>
            <div class="segment-route">
                <strong>${fromDest.name} → ${toDest.name}</strong>
            </div>
            <div class="segment-info">
                <div class="info-item">
                    <span class="info-label">Distance:</span>
                    <span class="info-value">${connection.distance} km</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Time:</span>
                    <span class="info-value">${connection.time}</span>
                </div>
            </div>
            <div class="transport-options">
                <h4>🚌 Available Transportation:</h4>
                <div class="transport-grid">
                    ${connection.transport.map(mode => `
                        <div class="transport-option">
                            <div class="transport-icon">${getTransportIcon(mode)}</div>
                            <div class="transport-name">${mode.replace('_', ' ').toUpperCase()}</div>
                            <div class="transport-cost">₹${calculateCost(connection.distance, mode)}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
}
// Enhanced Route Information Display
function displayRouteDetails(shortestPath, totalDistance, totalTime) {
    const routeDetailsPanel = document.getElementById('route-details');
    const transportModes = getAvailableTransportModes(shortestPath);
    
    routeDetailsPanel.innerHTML = `
        <div class="route-summary">
            <h3>🛣️ Shortest Route Found!</h3>
            <div class="distance-highlight">
                <span class="distance-number">${totalDistance}</span>
                <span class="distance-unit">km</span>
            </div>
            <p><strong>⏱️ Estimated Travel Time:</strong> ${totalTime}</p>
            
            <div class="transport-options">
                <h4>🚌 Available Transportation:</h4>
                <div class="transport-grid">
                    ${transportModes.map(transport => `
                        <div class="transport-card">
                            <div class="transport-icon">${getTransportIcon(transport.mode.toLowerCase().replace(' ', '_'))}</div>
                            <div class="transport-info">
                                <span class="transport-name">${transport.mode}</span>
                                <span class="transport-time">${transport.time}</span>
                                <span class="transport-price">${transport.price}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="route-path">
                <h4>📍 Route Path:</h4>
                <p>${shortestPath.map(id => (destinations.find(d => d.id === id) || {name: id}).name).join(' → ')}</p>
            </div>
        </div>
    `;
    
    // Mark distance on map
    markDistanceOnMap(totalDistance);
}

// Helper to lookup an edge between two node IDs
function findEdge(fromId, toId) {
    return distances.find(d =>
        (d.from === fromId && d.to === toId) ||
        (d.from === toId && d.to === fromId)
    ) || null;
}

// Calculate available transport modes with details
function getAvailableTransportModes(path) {
    const transportDetails = [];
    const modes = ['bus', 'train', 'taxi', 'self_drive'];
    
    modes.forEach(mode => {
        let isAvailable = true;
        let totalTime = 0;
        let estimatedCost = 0;
        
        // Check if mode is available for entire route
        for(let i = 0; i < path.length - 1; i++) {
            const fromId = path[i];
            const toId = path[i + 1];
            const edge = findEdge(fromId, toId);
            if(!edge || !edge.transport.includes(mode)) {
                isAvailable = false;
                break;
            }
            totalTime += parseFloat(edge.time);
            estimatedCost += calculateCost(edge.distance, mode);
        }
        
        if(isAvailable) {
            transportDetails.push({
                mode: mode.replace('_', ' ').toUpperCase(),
                time: `${Math.floor(totalTime)}h ${Math.round((totalTime % 1) * 60)}m`,
                price: `₹${estimatedCost}`
            });
        }
    });
    
    return transportDetails;
}

// Calculate estimated cost based on distance and transport mode
function calculateCost(distance, mode) {
    const rates = {
        'bus': 2,      // ₹2 per km
        'train': 1.5,  // ₹1.5 per km  
        'taxi': 12,    // ₹12 per km
        'self_drive': 8 // ₹8 per km (fuel + tolls)
    };
    return Math.round(distance * (rates[mode] || 2));
}

// Mark distance prominently on map
function markDistanceOnMap(distance) {
    // Create or update distance marker
    let distanceMarker = document.getElementById('distance-marker');
    if(!distanceMarker) {
        distanceMarker = document.createElement('div');
        distanceMarker.id = 'distance-marker';
        distanceMarker.className = 'distance-marker';
        document.querySelector('.map-container').appendChild(distanceMarker);
    }
    
    distanceMarker.innerHTML = `
        <div class="marker-content">
            <span class="marker-distance">${distance} km</span>
            <span class="marker-label">Shortest Route</span>
        </div>
    `;
    
    // Position marker at center of map
    distanceMarker.style.display = 'block';
}

// Update the main dijkstra function to call route details
function onAlgorithmComplete(shortestPath, totalDistance, totalTime) {
    // Existing animation code...
    animateShortestPath(shortestPath);
    
    // NEW: Display enhanced route details
    displayRouteDetails(shortestPath, totalDistance, totalTime);
    
    console.log(`✅ Shortest route found: ${totalDistance}km in ${totalTime}`);
}
