(function(){
	'use strict';

	// Data: representative POIs across Jharkhand with translations
	/** @typedef {{id:string,name:string,nameHi:string,city:string,cityHi:string,coords:{lat:number,lng:number},categories:string[],categoriesHi:string[],tags:string[],tagsHi:string[],avgHours:number,open?:string,close?:string,cost:"low"|"mid"|"high"}} POI */
	/** @type {POI[]} */
	const POIS = [
		{ id:'netarhat-sunrise', name:'Netarhat Sunrise Point', nameHi:'नेतरहाट सूर्योदय बिंदु', city:'Netarhat', cityHi:'नेतरहाट', coords:{lat:23.4806,lng:84.2676}, categories:['nature','viewpoint'], categoriesHi:['प्रकृति','दृश्य बिंदु'], tags:['hills','sunrise','scenic'], tagsHi:['पहाड़','सूर्योदय','सुंदर'], avgHours:2, cost:'low' },
		{ id:'patratu-valley', name:'Patratu Valley', nameHi:'पतरातू घाटी', city:'Patratu', cityHi:'पतरातू', coords:{lat:23.6223,lng:85.2799}, categories:['nature','drive'], categoriesHi:['प्रकृति','ड्राइव'], tags:['valley','lake'], tagsHi:['घाटी','झील'], avgHours:2, cost:'low' },
		{ id:'betla-park', name:'Betla National Park', nameHi:'बेतला राष्ट्रीय उद्यान', city:'Latehar', cityHi:'लातेहार', coords:{lat:23.9057,lng:84.2130}, categories:['wildlife','nature'], categoriesHi:['वन्यजीव','प्रकृति'], tags:['safari','tiger','forest'], tagsHi:['सफारी','बाघ','जंगल'], avgHours:5, cost:'mid' },
		{ id:'hundru-falls', name:'Hundru Falls', nameHi:'हुंडरू झरना', city:'Ranchi', cityHi:'रांची', coords:{lat:23.3770,lng:85.4663}, categories:['waterfalls','nature'], categoriesHi:['झरने','प्रकृति'], tags:['falls','monsoon'], tagsHi:['झरना','मानसून'], avgHours:2, cost:'low' },
		{ id:'dassam-falls', name:'Dassam Falls', nameHi:'दसम झरना', city:'Ranchi', cityHi:'रांची', coords:{lat:23.2634,lng:85.5610}, categories:['waterfalls','nature'], categoriesHi:['झरने','प्रकृति'], tags:['falls'], tagsHi:['झरना'], avgHours:2, cost:'low' },
		{ id:'jonha-falls', name:'Jonha Falls', nameHi:'जोन्हा झरना', city:'Ranchi', cityHi:'रांची', coords:{lat:23.3694,lng:85.7017}, categories:['waterfalls','nature'], categoriesHi:['झरने','प्रकृति'], tags:['falls'], tagsHi:['झरना'], avgHours:2, cost:'low' },
		{ id:'baidyanath', name:'Baidyanath Jyotirlinga Temple', nameHi:'बैद्यनाथ ज्योतिर्लिंग मंदिर', city:'Deoghar', cityHi:'देवघर', coords:{lat:24.4885,lng:86.6923}, categories:['spiritual','heritage'], categoriesHi:['आध्यात्मिक','विरासत'], tags:['temple','jyotirlinga'], tagsHi:['मंदिर','ज्योतिर्लिंग'], avgHours:2, cost:'low' },
		{ id:'trikut', name:'Trikut Pahar', nameHi:'त्रिकुट पहाड़', city:'Deoghar', cityHi:'देवघर', coords:{lat:24.4708,lng:86.6754}, categories:['adventure','nature'], categoriesHi:['रोमांच','प्रकृति'], tags:['trek','ropeway'], tagsHi:['ट्रेक','रोपवे'], avgHours:3, cost:'mid' },
		{ id:'hazaribagh-park', name:'Hazaribagh National Park', nameHi:'हजारीबाग राष्ट्रीय उद्यान', city:'Hazaribagh', cityHi:'हजारीबाग', coords:{lat:24.0193,lng:85.4860}, categories:['wildlife','nature'], categoriesHi:['वन्यजीव','प्रकृति'], tags:['deer','forest'], tagsHi:['हिरण','जंगल'], avgHours:4, cost:'mid' },
		{ id:'dimna-lake', name:'Dimna Lake', nameHi:'डिमना झील', city:'Jamshedpur', cityHi:'जमशेदपुर', coords:{lat:22.8380,lng:86.2661}, categories:['nature','relax'], categoriesHi:['प्रकृति','आराम'], tags:['lake','picnic'], tagsHi:['झील','पिकनिक'], avgHours:2, cost:'low' },
		{ id:'jagannath-temple', name:'Jagannath Temple Ranchi', nameHi:'जगन्नाथ मंदिर रांची', city:'Ranchi', cityHi:'रांची', coords:{lat:23.3005,lng:85.2829}, categories:['spiritual','heritage'], categoriesHi:['आध्यात्मिक','विरासत'], tags:['temple','view'], tagsHi:['मंदिर','दृश्य'], avgHours:1.5, cost:'low' },
		{ id:'rock-garden', name:'Rock Garden & Kanke Dam', nameHi:'रॉक गार्डन और कांके बांध', city:'Ranchi', cityHi:'रांची', coords:{lat:23.4000,lng:85.3170}, categories:['culture','nature'], categoriesHi:['संस्कृति','प्रकृति'], tags:['garden','sunset'], tagsHi:['बगीचा','सूर्यास्त'], avgHours:1.5, cost:'low' },
		{ id:'betla-fort', name:'Palamu Fort (Betla)', nameHi:'पलामू किला (बेतला)', city:'Latehar', cityHi:'लातेहार', coords:{lat:23.9266,lng:84.1035}, categories:['heritage'], categoriesHi:['विरासत'], tags:['fort','architecture'], tagsHi:['किला','वास्तुकला'], avgHours:2, cost:'low' },
		{ id:'bethesda-falls', name:'Panchghagh Falls', nameHi:'पंचघाघ झरना', city:'Khunti', cityHi:'खूंटी', coords:{lat:22.8969,lng:85.2727}, categories:['waterfalls','nature'], categoriesHi:['झरने','प्रकृति'], tags:['five streams'], tagsHi:['पांच धाराएं'], avgHours:2, cost:'low' },
	];

	// Complete translation system
	function translatePage(lang) {
		const elements = document.querySelectorAll('[data-en][data-hi]');
		elements.forEach(el => {
			const text = el.getAttribute(`data-${lang}`);
			if (text) {
				el.textContent = text;
			}
		});
		
		// Update select options
		const selects = document.querySelectorAll('select option[data-en][data-hi]');
		selects.forEach(option => {
			const text = option.getAttribute(`data-${lang}`);
			if (text) {
				option.textContent = text;
			}
		});
		
		// Update mode indicator
		const modeText = document.getElementById('mode-text');
		if (modeText) {
			const isOffline = !document.getElementById('offline-mode').checked;
			const offlineText = lang === 'hi' ? 'ऑफलाइन मोड' : 'Offline Mode';
			const aiText = lang === 'hi' ? 'AI मोड' : 'AI Mode';
			modeText.textContent = isOffline ? offlineText : aiText;
		}
		
		// Update nearby suggestions title
		const nearby = document.getElementById('nearby');
		if (nearby && nearby.querySelector('h4')) {
			const nearbyText = lang === 'hi' ? 'पास के सुझाव' : 'Nearby suggestions';
			nearby.querySelector('h4').textContent = nearbyText;
		}
	}

	let currentLang = 'en';

	function setLang(lang){
		currentLang = lang;
		translatePage(lang);
		
		// Update nearby suggestions if they exist
		const nearby = document.getElementById('nearby');
		if (nearby && nearby.querySelector('h4')) {
			const nearbyText = currentLang === 'hi' ? 'पास के सुझाव' : 'Nearby suggestions';
			nearby.querySelector('h4').textContent = nearbyText;
			
			// Update all POI entries in nearby suggestions
			const poiEntries = nearby.querySelectorAll('.poi');
			poiEntries.forEach(entry => {
				const strong = entry.querySelector('strong');
				const meta = entry.querySelector('.meta');
				if (strong && meta) {
					// Find the POI data by matching the current text
					const currentName = strong.textContent;
					const poi = POIS.find(p => p.name === currentName || p.nameHi === currentName);
					if (poi) {
						const poiName = currentLang === 'hi' ? poi.nameHi : poi.name;
						const poiCity = currentLang === 'hi' ? poi.cityHi : poi.city;
						const poiCategories = currentLang === 'hi' ? poi.categoriesHi : poi.categories;
						strong.textContent = poiName;
						meta.innerHTML = `${poiCity} • ${poiCategories.join(', ')}`;
					}
				}
			});
		}
	}

	function toRad(v){ return v * Math.PI / 180; }
	function haversineKm(a,b){
		const R = 6371;
		const dLat = toRad(b.lat - a.lat);
		const dLng = toRad(b.lng - a.lng);
		const s = Math.sin(dLat/2)**2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng/2)**2;
		return 2 * R * Math.asin(Math.sqrt(s));
	}
	function travelMinutes(km){ return Math.round((km / 40) * 60); }

	function generateItinerary(params){
		const { days, startCity, interests, pace } = params;
		const slotsPerDay = pace === 'fast' ? 4 : pace === 'relaxed' ? 2 : 3;
		const interestSet = new Set(interests);
		let candidates = POIS.filter(p => p.categories.some(c => interestSet.has(c)));
		if (candidates.length < days * slotsPerDay) {
			const popular = ['heritage','nature','culture','spiritual'];
			candidates = POIS.filter(p => p.categories.some(c => interestSet.has(c) || popular.includes(c)));
		}
		const startCityName = startCity && startCity.trim() ? startCity.trim() : 'Ranchi';
		const startRefs = POIS.filter(p => p.city.toLowerCase() === startCityName.toLowerCase());
		const startCoord = startRefs[0]?.coords || POIS.find(p => p.city==='Ranchi').coords;
		candidates = [...new Map(candidates.map(p => [p.id, p])).values()];
		candidates.sort((a,b)=>{
			const da = haversineKm(startCoord, a.coords);
			const db = haversineKm(startCoord, b.coords);
			const wa = a.categories.some(c=>interestSet.has(c)) ? -5 : 0;
			const wb = b.categories.some(c=>interestSet.has(c)) ? -5 : 0;
			return (da+wa) - (db+wb);
		});
		const byDay = [];
		let cursor = { lat: startCoord.lat, lng: startCoord.lng };
		const picked = new Set();
		for (let d=0; d<days; d++){
			const dayList = [];
			for (let s=0; s<slotsPerDay; s++){
				let best = null, bestDist = Infinity;
				for (let i=0;i<candidates.length;i++){
					const p = candidates[i];
					if (picked.has(p.id)) continue;
					const dist = haversineKm(cursor, p.coords);
					if (dist < bestDist){ best = p; bestDist = dist; }
				}
				if (!best) break;
				picked.add(best.id);
				dayList.push({ poi: best, travelKm: Math.round(bestDist), travelMin: travelMinutes(bestDist) });
				cursor = best.coords;
			}
			byDay.push(dayList);
		}
		return byDay;
	}

	function formatMinutes(min){ if (min < 60) return `${min} min`; const h = Math.floor(min/60), m = min%60; return m ? `${h}h ${m}m` : `${h}h`; }

	function renderItinerary(days){
		const container = document.getElementById('itinerary');
		container.innerHTML = '';
		const dayText = currentLang === 'hi' ? 'दिन' : 'Day';
		days.forEach((list, idx)=>{
			const card = document.createElement('div'); card.className = 'day-card';
			const title = document.createElement('h4'); title.textContent = `${dayText} ${idx+1}`; card.appendChild(title);
			list.forEach((stop)=>{
				const row = document.createElement('div'); row.className = 'poi';
				const poiName = currentLang === 'hi' ? stop.poi.nameHi : stop.poi.name;
				const poiCity = currentLang === 'hi' ? stop.poi.cityHi : stop.poi.city;
				const poiCategories = currentLang === 'hi' ? stop.poi.categoriesHi : stop.poi.categories;
				const left = document.createElement('div'); left.innerHTML = `<strong>${poiName}</strong><div class=meta>${poiCity} • ${poiCategories.join(', ')} • ~${stop.poi.avgHours}h</div>`;
				const right = document.createElement('div'); right.className = 'meta'; right.textContent = `${Math.max(1, stop.travelKm)} km • ${formatMinutes(stop.travelMin)}`;
				row.appendChild(left); row.appendChild(right); card.appendChild(row);
			});
			container.appendChild(card);
		});
	}

	// City list is now handled by HTML dropdown

	function updateNearby(userCoord){
		const box = document.getElementById('nearby');
		const nearbyText = currentLang === 'hi' ? 'पास के सुझाव' : 'Nearby suggestions';
		box.innerHTML = `<h4>${nearbyText}</h4>`;
		const list = POIS.map(p=>({p, d: haversineKm(userCoord, p.coords)})).sort((a,b)=>a.d-b.d).slice(0,5);
		list.forEach(({p,d})=>{
			const row = document.createElement('div'); row.className = 'poi';
			const poiName = currentLang === 'hi' ? p.nameHi : p.name;
			const poiCity = currentLang === 'hi' ? p.cityHi : p.city;
			const poiCategories = currentLang === 'hi' ? p.categoriesHi : p.categories;
			row.innerHTML = `<div><strong>${poiName}</strong><div class=meta>${poiCity} • ${poiCategories.join(', ')}</div></div><div class=meta>${d.toFixed(1)} km</div>`;
			box.appendChild(row);
		});
	}

	function savePlan(){
		const data = collectParams(); localStorage.setItem('jh_plan_params', JSON.stringify(data));
		const itinerary = window.__lastItinerary || []; localStorage.setItem('jh_plan_itinerary', JSON.stringify(itinerary));
		const savedText = currentLang === 'hi' ? 'सेव किया गया' : 'Saved';
		alert(savedText);
	}
	function loadPlan(){
		try{
			const params = JSON.parse(localStorage.getItem('jh_plan_params')||'null');
			if (params){
				document.getElementById('days').value = params.days;
				document.getElementById('startCity').value = params.startCity;
				document.getElementById('budget').value = params.budget;
				document.getElementById('pace').value = params.pace;
				document.getElementById('companions').value = params.companions;
				const boxes = document.querySelectorAll('fieldset.interests input[type=checkbox]'); boxes.forEach(b=> b.checked = params.interests.includes(b.value));
			}
			const itin = JSON.parse(localStorage.getItem('jh_plan_itinerary')||'null');
			if (itin){ window.__lastItinerary = itin; renderItinerary(itin); }
		}catch(e){ console.error(e); }
	}

	function collectParams(){
		const days = Math.max(1, Math.min(14, Number(document.getElementById('days').value || 3)));
		const startCity = document.getElementById('startCity').value || 'Ranchi';
		const budget = document.getElementById('budget').value;
		const pace = document.getElementById('pace').value;
		const companions = document.getElementById('companions').value;
		const interests = Array.from(document.querySelectorAll('fieldset.interests input[type=checkbox]:checked')).map(i=>i.value);
		return { days, startCity, budget, pace, companions, interests };
	}

	// OpenRouter helper (optional enrichment)
	async function generateWithLLM(prompt){
		const provider = localStorage.getItem('jh_ai_provider') || 'openai';
		// Hardcoded key - your OpenRouter key
		const key = localStorage.getItem('jh_ai_key') || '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';
		if (provider === 'none' || !key) return null;
		const payload = {
			model: "meta-llama/llama-3.1-8b-instruct",
			messages: [{ role: "user", content: prompt }]
		};
		const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				"Authorization": `Bearer ${key}`,
				"HTTP-Referer": window.location.origin,
				"X-Title": "Jharkhand Travel Planner"
			},
			body: JSON.stringify(payload)
		});
		if (!res.ok) throw new Error('LLM request failed');
		const data = await res.json();
		return data.choices?.[0]?.message?.content || '';
	}

	// Format AI text (remove markdown, format nicely)
	function formatAIText(text) {
		if (!text) return '';
		
		// Clean up the text first
		let formatted = text.trim();
		
		// Remove common markdown artifacts
		formatted = formatted
			.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold
			.replace(/\*(.*?)\*/g, '<em>$1</em>') // Italic
			.replace(/^#+\s*(.*)$/gm, '<h5>$1</h5>') // Headers
			.replace(/^\*\s+(.*)$/gm, '<li>$1</li>') // Bullet points
			.replace(/^\d+\.\s+(.*)$/gm, '<li>$1</li>') // Numbered lists
			.replace(/```[\s\S]*?```/g, '') // Remove code blocks
			.replace(/`([^`]+)`/g, '<code>$1</code>') // Inline code
			.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // Remove links, keep text
			.replace(/\n{3,}/g, '\n\n') // Reduce multiple newlines
			.replace(/\n\n/g, '</p><p>') // Paragraph breaks
			.replace(/\n/g, '<br>'); // Line breaks
		
		// Wrap in paragraphs if not already wrapped
		if (!formatted.includes('<p>')) {
			formatted = `<p>${formatted}</p>`;
		}
		
		// Clean up empty paragraphs and fix formatting
		formatted = formatted
			.replace(/<p><\/p>/g, '')
			.replace(/<p>\s*<\/p>/g, '')
			.replace(/<br>\s*<br>/g, '</p><p>')
			.replace(/<p><br>/g, '<p>')
			.replace(/<br><\/p>/g, '</p>');
		
		return formatted;
	}

	// Show loading indicator
	function showLoadingIndicator() {
		const container = document.getElementById('itinerary');
		const loading = document.createElement('div');
		loading.className = 'day-card loading-card';
		loading.id = 'ai-loading';
		const aiModeText = currentLang === 'hi' ? 'AI मोड' : 'AI Mode';
		const loadingText = currentLang === 'hi' ? 'बुद्धिमान सुझाव उत्पन्न कर रहे हैं...' : 'Generating intelligent insights...';
		loading.innerHTML = `
			<div style="display: flex; align-items: center; gap: 12px;">
				<div class="spinner"></div>
				<div>
					<h4>${aiModeText}</h4>
					<div class="meta">${loadingText}</div>
				</div>
			</div>
		`;
		container.prepend(loading);
	}

	// Remove loading indicator
	function removeLoadingIndicator() {
		const loading = document.getElementById('ai-loading');
		if (loading) loading.remove();
	}

	async function onGenerate(e){
		e && e.preventDefault();
		const params = collectParams();
		const plan = generateItinerary(params);
		window.__lastItinerary = plan;
		renderItinerary(plan);

		// Check if AI mode is enabled
		const isOfflineMode = !document.getElementById('offline-mode').checked; // Inverted logic
		if (!isOfflineMode) {
			// Show loading indicator
			showLoadingIndicator();
			
			// AI enrichment with OpenRouter
			try {
				const textPlan = plan.map((day, i) => `Day ${i+1}: ` + day.map(s => s.poi.name).join(", ")).join("\n");
				const language = currentLang === 'hi' ? 'Hindi' : 'English';
				const prompt = `You are a local travel expert for Jharkhand, India. Create a professional, concise brief for this plan in ${language}. Explain relevance and practical tips (travel timing, sequencing, local nuances). Keep it practical and avoid generic travel advice. Format as clean text without markdown. If responding in Hindi, use appropriate Hindi terminology for places and activities.`;
				const llmText = await generateWithLLM(prompt);
				
				// Remove loading indicator
				removeLoadingIndicator();
				
				if (llmText) {
					const container = document.getElementById('itinerary');
					const note = document.createElement('div');
					note.className = 'day-card ai-notes';
					const aiTitle = currentLang === 'hi' ? 'AI सुझाव' : 'AI Insights';
					note.innerHTML = `<h4>${aiTitle}</h4><div class="ai-content">${formatAIText(llmText)}</div>`;
					container.prepend(note);
				}
			} catch(err){ 
				console.warn('AI enrichment failed:', err);
				// Remove loading indicator
				removeLoadingIndicator();
				
				// Show error message
				const container = document.getElementById('itinerary');
				const error = document.createElement('div');
				error.className = 'day-card error-card';
				const aiModeText = currentLang === 'hi' ? 'AI मोड' : 'AI Mode';
				const errorText = currentLang === 'hi' ? 'AI सुविधा उपलब्ध नहीं है। ऑफलाइन मोड का उपयोग कर रहे हैं।' : 'AI enhancement unavailable. Using offline mode.';
				error.innerHTML = `<h4>${aiModeText}</h4><div class="meta" style="color: #ff6b6b;">${errorText}</div>`;
				container.prepend(error);
			}
		}
	}

	function saveSettings(){
		const provider = document.getElementById('ai-provider').value;
		const key = document.getElementById('api-key').value;
		localStorage.setItem('jh_ai_provider', provider);
		if (key) localStorage.setItem('jh_ai_key', key);
	}
	function loadSettings(){
		const provider = localStorage.getItem('jh_ai_provider') || 'openai'; document.getElementById('ai-provider').value = provider;
		const key = localStorage.getItem('jh_ai_key') || ''; document.getElementById('api-key').value = key;
	}

	// Toggle mode handler
	function updateModeIndicator(){
		const isOffline = !document.getElementById('offline-mode').checked; // Inverted logic
		const offlineText = currentLang === 'hi' ? 'ऑफलाइन मोड' : 'Offline Mode';
		const aiText = currentLang === 'hi' ? 'AI मोड' : 'AI Mode';
		document.getElementById('mode-text').textContent = isOffline ? offlineText : aiText;
		
		// Clear any existing AI content when switching modes
		const existingAI = document.querySelector('.ai-notes, .error-card, #ai-loading');
		if (existingAI) existingAI.remove();
	}

	document.addEventListener('DOMContentLoaded', ()=>{
		setLang('en'); loadSettings();
		
		// Mode toggle
		document.getElementById('offline-mode').addEventListener('change', (e) => {
			updateModeIndicator();
			// If switching to offline mode, clear any AI content
			if (!e.target.checked) { // Inverted logic
				const existingAI = document.querySelector('.ai-notes, .error-card, #ai-loading');
				if (existingAI) existingAI.remove();
			}
		});
		updateModeIndicator();
		
		document.getElementById('planner-form').addEventListener('submit', onGenerate);
		document.getElementById('btn-reset').addEventListener('click', ()=>{ document.getElementById('planner-form').reset(); });
		document.getElementById('btn-print').addEventListener('click', ()=> window.print());
		document.getElementById('btn-save').addEventListener('click', savePlan);
		document.getElementById('btn-load').addEventListener('click', loadPlan);
		document.getElementById('btn-geolocate').addEventListener('click', ()=>{
			if (!navigator.geolocation) {
				const errorText = currentLang === 'hi' ? 'जियोलोकेशन समर्थित नहीं है' : 'Geolocation not supported';
				return alert(errorText);
			}
			navigator.geolocation.getCurrentPosition((pos)=>{ updateNearby({lat: pos.coords.latitude, lng: pos.coords.longitude}); }, ()=>{ 
				const errorText = currentLang === 'hi' ? 'लोकेशन प्राप्त करने में असमर्थ' : 'Unable to get location';
				alert(errorText); 
			});
		});
		document.getElementById('lang-toggle').addEventListener('click', (e)=>{ const next = currentLang === 'en' ? 'hi' : 'en'; setLang(next); e.target.textContent = next === 'en' ? 'HI' : 'EN'; });
		const dialog = document.getElementById('settings-dialog');
		document.getElementById('open-settings').addEventListener('click', ()=> dialog.showModal());
		document.getElementById('save-settings').addEventListener('click', ()=>{ saveSettings(); dialog.close(); });
		const copyBtn = document.getElementById('btn-copy-json');
		copyBtn?.addEventListener('click', ()=>{
			const data = { params: collectParams(), itinerary: window.__lastItinerary || [] };
			navigator.clipboard?.writeText(JSON.stringify(data, null, 2));
			const copiedText = currentLang === 'hi' ? 'कॉपी किया गया' : 'Copied';
			alert(copiedText);
		});
		updateNearby(POIS.find(p=>p.city==='Ranchi').coords);
	});
})();
