// Tourism destinations data for Jharkhand
const destinationsData = {
  destinations: [
    {
      id: 'baidyanath-temple',
      name: 'Baidyanath Temple',
      description: 'One of the twelve Jyotirlingas, this ancient temple is a major pilgrimage site. Experience the spiritual aura and architectural grandeur through our virtual tour.',
      image: 'temple.jpg', // Using local image
      vrPage: 'baidyanath-vr.html',
      category: 'temple',
      location: 'Deoghar',
      coordinates: { lat: 24.4889, lng: 86.7000 },
      vrLocations: [
        {
          name: 'Temple Entrance',
          image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&h=400&fit=crop&q=80',
          description: 'Welcome to the sacred entrance of Baidyanath Temple, one of the twelve Jyotirlingas. This magnificent temple complex dates back to ancient times and is a major pilgrimage site.'
        },
        {
          name: 'Main Hall',
          image: 'temple-mainhall.jpg',
          description: 'Step into the main hall where devotees gather for prayers and ceremonies. The hall features beautiful pillars, traditional artwork, and the sacred atmosphere.'
        },
        {
          name: 'Courtyard',
          image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop&q=80',
          description: 'The peaceful courtyard offers a serene space for meditation and reflection. Surrounded by the temple architecture, this area provides a tranquil environment.'
        }
      ]
    },
    {
      id: 'hundru-falls',
      name: 'Hundru Falls',
      description: 'The highest waterfall in Jharkhand, cascading from a height of 98 meters. Immerse yourself in the natural beauty and power of this magnificent waterfall.',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=200&fit=crop&q=80',
      vrPage: 'hundru-vr.html',
      category: 'waterfall',
      location: 'Ranchi',
      coordinates: { lat: 23.3441, lng: 85.3096 },
      vrLocations: [
        {
          name: 'Waterfall View',
          image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop&q=80',
          description: 'Experience the majestic Hundru Falls, Jharkhand\'s highest waterfall at 98 meters. Feel the power and beauty of nature as water cascades down the rocky cliffs.'
        },
        {
          name: 'Pool Area',
          image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=400&fit=crop&q=80',
          description: 'The natural pool at the base of Hundru Falls offers a refreshing retreat. Surrounded by rocks and vegetation, this area provides a peaceful spot to enjoy the sound of falling water.'
        },
        {
          name: 'Viewpoint',
          image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop&q=80',
          description: 'From this elevated position, take in the panoramic view of Hundru Falls and the surrounding valley. The viewpoint offers the perfect perspective to appreciate the full scale and beauty.'
        }
      ]
    },
    {
      id: 'betla-national-park',
      name: 'Betla National Park',
      description: 'A wildlife sanctuary home to tigers, elephants, and diverse flora. Explore the rich biodiversity and natural habitats through our virtual safari.',
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=200&fit=crop&q=80',
      vrPage: 'betla-vr.html',
      category: 'wildlife',
      location: 'Palamu',
      coordinates: { lat: 23.8000, lng: 84.2000 },
      vrLocations: [
        {
          name: 'Forest Trail',
          image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=400&fit=crop&q=80',
          description: 'Welcome to Betla National Park, a wildlife sanctuary home to tigers, elephants, and diverse flora. This forest trail takes you through the heart of the park.'
        },
        {
          name: 'Watering Hole',
          image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop&q=80',
          description: 'This natural watering hole is a crucial gathering spot for the park\'s wildlife. Here, you might spot various animals coming to drink.'
        },
        {
          name: 'Wildlife Viewing',
          image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&h=400&fit=crop&q=80',
          description: 'From this strategic viewing point, you can observe the diverse wildlife that calls Betla National Park home. Keep your eyes peeled for tigers, elephants, deer, and numerous bird species.'
        }
      ]
    },
    {
      id: 'rajrappa-temple',
      name: 'Rajrappa Temple',
      description: 'A sacred temple dedicated to Chhinnamastika Devi, known for its unique architecture and spiritual significance. Experience the divine atmosphere virtually.',
      image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=400&h=200&fit=crop&q=80',
      vrPage: 'rajrappa-vr.html',
      category: 'temple',
      location: 'Ramgarh',
      coordinates: { lat: 23.6333, lng: 85.5167 },
      vrLocations: [
        {
          name: 'Temple Complex',
          image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&h=400&fit=crop&q=80',
          description: 'Welcome to Rajrappa Temple, a sacred temple dedicated to Chhinnamastika Devi. This unique temple is known for its distinctive architecture and spiritual significance.'
        },
        {
          name: 'Sacred River',
          image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop&q=80',
          description: 'The temple is situated near the confluence of the Damodar and Bhairavi rivers, creating a sacred and serene environment. The flowing waters add to the spiritual ambiance.'
        },
        {
          name: 'Prayer Hall',
          image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=400&fit=crop&q=80',
          description: 'Step into the prayer hall where devotees gather to offer their prayers to Chhinnamastika Devi. The hall features traditional Indian architecture with intricate carvings.'
        }
      ]
    },
    {
      id: 'netarhat-hill-station',
      name: 'Netarhat Hill Station',
      description: 'Known as the "Queen of Chotanagpur", this hill station offers breathtaking views and pleasant weather. Take a virtual journey through its scenic landscapes.',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=200&fit=crop&q=80',
      vrPage: 'netarhat-vr.html',
      category: 'hill-station',
      location: 'Latehar',
      coordinates: { lat: 23.4667, lng: 84.1833 },
      vrLocations: [
        {
          name: 'Sunrise Point',
          image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop&q=80',
          description: 'Welcome to Netarhat, known as the "Queen of Chotanagpur" hill station. This sunrise point offers breathtaking views and pleasant weather throughout the year.'
        },
        {
          name: 'Forest Walk',
          image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=400&fit=crop&q=80',
          description: 'Take a peaceful walk through the dense forests of Netarhat, where you can enjoy the cool mountain air and the sounds of nature.'
        },
        {
          name: 'Valley View',
          image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&h=400&fit=crop&q=80',
          description: 'From this elevated viewpoint, marvel at the stunning valley below with its rolling hills and lush greenery.'
        }
      ]
    },
    {
      id: 'patratu-valley',
      name: 'Patratu Valley',
      description: 'A picturesque valley surrounded by hills and forests, perfect for nature lovers. Discover the serene beauty and tranquility of this hidden gem.',
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=200&fit=crop&q=80',
      vrPage: 'patratu-vr.html',
      category: 'valley',
      location: 'Ramgarh',
      coordinates: { lat: 23.6333, lng: 85.5167 },
      vrLocations: [
        {
          name: 'Valley Overview',
          image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=400&fit=crop&q=80',
          description: 'Welcome to Patratu Valley, a picturesque valley surrounded by hills and forests. This hidden gem offers a perfect retreat for nature lovers.'
        },
        {
          name: 'Lakeside View',
          image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop&q=80',
          description: 'Enjoy the peaceful lakeside view of Patratu Valley, where the calm waters reflect the surrounding hills and forests.'
        },
        {
          name: 'Mountain Trail',
          image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&h=400&fit=crop&q=80',
          description: 'Explore the scenic mountain trails of Patratu Valley, where you can discover the natural beauty of the region.'
        }
      ]
    }
  ]
};

// API Integration Functions
class TourismAPI {
  constructor() {
    this.foursquareAPIKey = 'fsq3U0WEgNFs0hDnP9MKFlUvw5ELAGF4Rn93iQb0FCntdKk=';
    this.foursquareBaseURL = 'https://api.foursquare.com/v3/places';
    this.localData = destinationsData;
    this.cache = new Map();
    this.cacheTimeout = 10 * 60 * 1000; // 10 minutes
  }

  // Get all destinations (hardcoded popular spots + API results)
  async getDestinations() {
    try {
      // First, get hardcoded popular destinations
      const hardcodedDestinations = this.localData.destinations;
      
      // Then try to get additional destinations from Foursquare
      const apiDestinations = await this.getFoursquareDestinations();
      
      // Combine both
      return [...hardcodedDestinations, ...apiDestinations];
    } catch (error) {
      console.log('API not available, using local data only:', error);
      return this.localData.destinations;
    }
  }

  // Get destinations from Foursquare API
  async getFoursquareDestinations() {
    const cacheKey = 'foursquare_destinations';
    const cached = this.cache.get(cacheKey);
    
    if (cached && Date.now() - cached.timestamp < this.cacheTimeout) {
      return cached.data;
    }

    try {
      // Search for tourist attractions in Jharkhand
      const response = await fetch(`${this.foursquareBaseURL}/search?query=tourist%20attraction&ll=23.3441,85.3096&radius=100000&limit=20`, {
        headers: {
          'Authorization': this.foursquareAPIKey,
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        const formattedDestinations = this.formatFoursquareData(data.results);
        
        // Cache the results
        this.cache.set(cacheKey, { data: formattedDestinations, timestamp: Date.now() });
        
        return formattedDestinations;
      }
    } catch (error) {
      console.log('Foursquare API error:', error);
    }
    
    return [];
  }

  // Get specific destination by ID
  async getDestination(id) {
    try {
      const response = await fetch(`${this.baseURL}/destinations/${id}`);
      if (response.ok) {
        return await response.json();
      }
    } catch (error) {
      console.log('API not available, using local data:', error);
    }
    
    // Fallback to local data
    return this.localData.destinations.find(dest => dest.id === id);
  }

  // Format Foursquare API data
  formatFoursquareData(places) {
    return places.map(place => ({
      id: place.fsq_id,
      name: place.name,
      description: place.description || `A beautiful tourist destination in Jharkhand. ${place.categories?.[0]?.name || 'Explore this amazing place!'}`,
      image: place.photos?.[0] ? `${place.photos[0].prefix}800x400${place.photos[0].suffix}` : this.getPlaceholderImage(place.name),
      vrPage: `dynamic-vr.html?id=${place.fsq_id}`,
      category: this.categorizeFoursquarePlace(place.categories),
      location: place.location?.formatted_address || place.location?.address || 'Jharkhand, India',
      coordinates: {
        lat: place.geocodes?.main?.latitude || 23.3441,
        lng: place.geocodes?.main?.longitude || 85.3096
      },
      rating: place.rating || 4.0,
      priceLevel: place.price || 1,
      isFromAPI: true,
      vrLocations: this.generateVRLocations(place)
    }));
  }

  // Categorize Foursquare place
  categorizeFoursquarePlace(categories) {
    if (!categories || categories.length === 0) return 'attraction';
    
    const categoryMap = {
      'temple': 'temple',
      'hindu_temple': 'temple',
      'waterfall': 'waterfall',
      'falls': 'waterfall',
      'park': 'wildlife',
      'national_park': 'wildlife',
      'zoo': 'wildlife',
      'mountain': 'hill-station',
      'hill': 'hill-station',
      'valley': 'valley',
      'museum': 'museum',
      'historical_site': 'historical',
      'monument': 'historical',
      'fort': 'historical',
      'palace': 'historical',
      'lake': 'valley',
      'river': 'valley',
      'garden': 'wildlife',
      'forest': 'wildlife',
      'cave': 'attraction',
      'beach': 'valley'
    };

    const categoryName = categories[0].name.toLowerCase();
    for (const [key, value] of Object.entries(categoryMap)) {
      if (categoryName.includes(key)) {
        return value;
      }
    }
    
    return 'attraction';
  }

  // Generate VR locations for API destinations
  generateVRLocations(place) {
    const baseImage = place.photos?.[0] ? `${place.photos[0].prefix}800x400${place.photos[0].suffix}` : this.getPlaceholderImage(place.name);
    const category = this.categorizeFoursquarePlace(place.categories);
    
    // Generate specific VR locations based on category
    let vrLocations = [];
    
    switch (category) {
      case 'waterfall':
        vrLocations = [
          {
            name: 'Waterfall View',
            image: baseImage,
            description: `Experience the majestic beauty of ${place.name}. Feel the power and energy of the cascading water as it creates a spectacular natural display.`
          },
          {
            name: 'Pool Area',
            image: this.getPlaceholderImage(`${place.name} - Pool Area`),
            description: `Explore the natural pool at the base of ${place.name}. This serene area offers a perfect spot to enjoy the sound of falling water and the cool mist.`
          },
          {
            name: 'Viewpoint',
            image: this.getPlaceholderImage(`${place.name} - Viewpoint`),
            description: `From this elevated position, take in the panoramic view of ${place.name} and the surrounding landscape. The viewpoint offers the perfect perspective to appreciate the full scale and beauty.`
          }
        ];
        break;
        
      case 'temple':
        vrLocations = [
          {
            name: 'Temple Entrance',
            image: baseImage,
            description: `Welcome to the sacred ${place.name}. Experience the spiritual atmosphere and architectural beauty of this ancient place of worship.`
          },
          {
            name: 'Main Hall',
            image: this.getPlaceholderImage(`${place.name} - Main Hall`),
            description: `Step into the main hall of ${place.name} where devotees gather for prayers and ceremonies. Feel the divine energy and spiritual significance.`
          },
          {
            name: 'Courtyard',
            image: this.getPlaceholderImage(`${place.name} - Courtyard`),
            description: `The peaceful courtyard of ${place.name} offers a serene space for meditation and reflection. Surrounded by sacred architecture, this area provides tranquility.`
          }
        ];
        break;
        
      case 'wildlife':
        vrLocations = [
          {
            name: 'Nature Trail',
            image: baseImage,
            description: `Welcome to ${place.name}, a natural sanctuary teeming with wildlife and diverse flora. This trail takes you through the heart of nature's beauty.`
          },
          {
            name: 'Wildlife Viewing',
            image: this.getPlaceholderImage(`${place.name} - Wildlife Viewing`),
            description: `From this strategic viewing point, observe the diverse wildlife that calls ${place.name} home. Keep your eyes peeled for various species in their natural habitat.`
          },
          {
            name: 'Natural Habitat',
            image: this.getPlaceholderImage(`${place.name} - Natural Habitat`),
            description: `Explore the natural habitat of ${place.name} and discover the intricate ecosystem that supports a wide variety of plant and animal life.`
          }
        ];
        break;
        
      case 'hill-station':
        vrLocations = [
          {
            name: 'Mountain View',
            image: baseImage,
            description: `Welcome to ${place.name}, a breathtaking hill station with panoramic mountain views. Experience the cool mountain air and stunning landscapes.`
          },
          {
            name: 'Valley View',
            image: this.getPlaceholderImage(`${place.name} - Valley View`),
            description: `From this elevated position, marvel at the stunning valley below with its rolling hills and lush greenery. The view from ${place.name} is truly spectacular.`
          },
          {
            name: 'Forest Walk',
            image: this.getPlaceholderImage(`${place.name} - Forest Walk`),
            description: `Take a peaceful walk through the dense forests of ${place.name}, where you can enjoy the cool mountain air and the sounds of nature.`
          }
        ];
        break;
        
      default:
        vrLocations = [
          {
            name: 'Main View',
            image: baseImage,
            description: `Welcome to ${place.name}. Experience the beauty and atmosphere of this amazing destination in Jharkhand.`
          },
          {
            name: 'Surrounding Area',
            image: this.getPlaceholderImage(`${place.name} - Surrounding Area`),
            description: `Explore the surrounding area of ${place.name} and discover the natural beauty and cultural significance of this location.`
          },
          {
            name: 'Detailed View',
            image: this.getPlaceholderImage(`${place.name} - Detailed View`),
            description: `Take a closer look at the intricate details and unique features that make ${place.name} a special destination.`
          }
        ];
    }
    
    return vrLocations;
  }

  // Get placeholder image for VR (2:1 aspect ratio)
  getPlaceholderImage(text) {
    const encodedText = encodeURIComponent(text);
    return `https://via.placeholder.com/800x400/080c14/ffb740?text=${encodedText}`;
  }

  // Search destinations using Foursquare API
  async searchDestinations(query) {
    const cacheKey = `search_${query}`;
    const cached = this.cache.get(cacheKey);
    
    if (cached && Date.now() - cached.timestamp < this.cacheTimeout) {
      return cached.data;
    }

    try {
      // Search in hardcoded destinations first
      const hardcodedResults = this.localData.destinations.filter(dest => 
        dest.name.toLowerCase().includes(query.toLowerCase()) ||
        dest.description.toLowerCase().includes(query.toLowerCase()) ||
        dest.category.toLowerCase().includes(query.toLowerCase()) ||
        dest.location.toLowerCase().includes(query.toLowerCase())
      );

      // Enhanced Foursquare API search with multiple queries
      const searchQueries = [
        query, // Original query
        `${query} falls`, // For waterfalls like "Dassam Falls"
        `${query} temple`, // For temples
        `${query} park`, // For parks
        `${query} tourist`, // For tourist attractions
        `${query} jharkhand` // With state name
      ];

      let allApiResults = [];
      
      // Search with multiple query variations
      for (const searchQuery of searchQueries) {
        try {
          const response = await fetch(`${this.foursquareBaseURL}/search?query=${encodeURIComponent(searchQuery)}&ll=23.3441,85.3096&radius=150000&limit=5`, {
            headers: {
              'Authorization': this.foursquareAPIKey,
              'Accept': 'application/json'
            }
          });

          if (response.ok) {
            const data = await response.json();
            const results = this.formatFoursquareData(data.results);
            allApiResults = [...allApiResults, ...results];
          }
        } catch (error) {
          console.log(`Search failed for query: ${searchQuery}`, error);
        }
      }

      // Remove duplicates based on place ID
      const uniqueApiResults = allApiResults.filter((place, index, self) => 
        index === self.findIndex(p => p.id === place.id)
      );

      // Combine results (API results first, then hardcoded)
      const allResults = [...uniqueApiResults, ...hardcodedResults];
      
      // Cache the results
      this.cache.set(cacheKey, { data: allResults, timestamp: Date.now() });
      
      return allResults;
    } catch (error) {
      console.log('Search API not available, using local search only:', error);
      
      // Fallback to local search only
      return this.localData.destinations.filter(dest => 
        dest.name.toLowerCase().includes(query.toLowerCase()) ||
        dest.description.toLowerCase().includes(query.toLowerCase()) ||
        dest.category.toLowerCase().includes(query.toLowerCase()) ||
        dest.location.toLowerCase().includes(query.toLowerCase())
      );
    }
  }

  // Get destinations by category
  async getDestinationsByCategory(category) {
    try {
      const response = await fetch(`${this.baseURL}/destinations/category/${category}`);
      if (response.ok) {
        return await response.json();
      }
    } catch (error) {
      console.log('API not available, using local data:', error);
    }
    
    // Fallback to local data
    return this.localData.destinations.filter(dest => dest.category === category);
  }

  // Get weather data for a location (example integration)
  async getWeatherData(lat, lng) {
    try {
      // Example: OpenWeatherMap API
      const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&appid=YOUR_API_KEY&units=metric`);
      if (response.ok) {
        return await response.json();
      }
    } catch (error) {
      console.log('Weather API not available:', error);
    }
    return null;
  }

  // Get nearby attractions (example integration)
  async getNearbyAttractions(lat, lng, radius = 50) {
    try {
      // Example: Google Places API or similar
      const response = await fetch(`${this.baseURL}/nearby?lat=${lat}&lng=${lng}&radius=${radius}`);
      if (response.ok) {
        return await response.json();
      }
    } catch (error) {
      console.log('Nearby attractions API not available:', error);
    }
    return [];
  }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { destinationsData, TourismAPI };
}
