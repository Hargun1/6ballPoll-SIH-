// Hardcoded destinations data for Jharkhand Tourism
// Easy to edit - just change the image file names and descriptions

const destinationsData = {
  destinations: [
    {
      id: 'baidyanath-temple',
      name: 'Baidyanath Temple',
      description: 'One of the twelve Jyotirlingas, this ancient temple is a major pilgrimage site.',
      image: 'temple.jpg', // ← CHANGE THIS IMAGE
      vrPage: 'baidyanath-vr.html',
      category: 'temple',
      location: 'Deoghar, Jharkhand',
      vrLocations: [
        {
          name: 'Temple Entrance',
          image: 'templeentrance.jpg', // matches file
          description: 'Welcome to the sacred entrance of Baidyanath Temple, one of the twelve Jyotirlingas.'
        },
        {
          name: 'Main Hall',
          image: 'temple-mainhall.jpg', // matches file
          description: 'Step into the main hall where devotees gather for prayers and ceremonies.'
        },
        {
          name: 'Courtyard',
          image: 'templecourtyard.jpg', // matches file
          description: 'The peaceful courtyard offers a serene space for meditation and reflection.'
        }
      ]
    },
    {
      id: 'hundru-falls',
      name: 'Hundru Falls',
      description: 'The highest waterfall in Jharkhand, cascading from a height of 98 meters.',
      image: 'hundru falls.jpg', // matches file (note the space)
      vrPage: 'hundru-vr.html',
      category: 'waterfall',
      location: 'Ranchi, Jharkhand',
      vrLocations: [
        {
          name: 'Waterfall View',
          image: 'hundruwaterfall.jpg', // fixed filename
          description: 'Experience the majestic Hundru Falls, Jharkhand\'s highest waterfall at 98 meters.'
        },
        {
          name: 'Pool Area',
          image: 'hundrupool.jpg', // matches file
          description: 'The natural pool at the base of Hundru Falls offers a refreshing retreat.'
        },
        {
          name: 'Viewpoint',
          image: 'hundruview.jpg', // matches file
          description: 'From this elevated position, take in the panoramic view of Hundru Falls.'
        }
      ]
    },
    {
      id: 'betla-national-park',
      name: 'Betla National Park',
      description: 'A wildlife sanctuary home to tigers, elephants, and diverse flora.',
      image: 'betla.jpeg', // matches file
      vrPage: 'betla-vr.html',
      category: 'wildlife',
      location: 'Palamu, Jharkhand',
      vrLocations: [
        {
          name: 'Forest Trail',
          image: 'betlanigga.jpg', // file present as base image
          description: 'Welcome to Betla National Park, a wildlife sanctuary home to tigers and elephants.'
        },
        {
          name: 'Watering Hole',
          image: 'betlanigga2.jpg', // matches file
          description: 'This natural watering hole is a crucial gathering spot for the park\'s wildlife.'
        },
        {
          name: 'Wildlife Viewing',
          image: 'betlanigga3.jpg', // matches file
          description: 'From this strategic viewing point, observe the diverse wildlife of the park.'
        }
      ]
    },
    {
      id: 'rajrappa-temple',
      name: 'Rajrappa Temple',
      description: 'A sacred temple dedicated to Chhinnamastika Devi with unique architecture.',
      image: 'rajrappa.jpg', // matches file
      vrPage: 'rajrappa-vr.html',
      category: 'temple',
      location: 'Ramgarh, Jharkhand',
      vrLocations: [
        {
          name: 'Temple Complex',
          image: 'rajrappanigga1.jpg', // fixed filename
          description: 'Welcome to Rajrappa Temple, a sacred temple dedicated to Chhinnamastika Devi.'
        },
        {
          name: 'Sacred River',
          image: 'rajrappanigga2.jpg', // fixed filename
          description: 'The temple is situated near the confluence of the Damodar and Bhairavi rivers.'
        },
        {
          name: 'Prayer Hall',
          image: 'rajrappanigga3.jpg', // fixed filename
          description: 'Step into the prayer hall where devotees gather to offer their prayers.'
        }
      ]
    },
    {
      id: 'netarhat-hill-station',
      name: 'Netarhat Hill Station',
      description: 'Known as the "Queen of Chotanagpur" with breathtaking views.',
      image: 'netarhat.jpg', // matches file
      vrPage: 'netarhat-vr.html',
      category: 'hill-station',
      location: 'Latehar, Jharkhand',
      vrLocations: [
        {
          name: 'Sunrise Point',
          image: 'netarhatnigga1.jpg', // fixed filename
          description: 'Welcome to Netarhat, known as the "Queen of Chotanagpur" hill station.'
        },
        {
          name: 'Forest Walk',
          image: 'netarhatnigga2.jpg', // fixed filename
          description: 'Take a peaceful walk through the dense forests of Netarhat.'
        },
        {
          name: 'Valley View',
          image: 'netarhatnigga3.jpg', // fixed filename
          description: 'From this elevated viewpoint, marvel at the stunning valley below.'
        }
      ]
    },
    {
      id: 'patratu-valley',
      name: 'Patratu Valley',
      description: 'A picturesque valley surrounded by hills and forests.',
      image: 'patratu.jpg', // matches file
      vrPage: 'patratu-vr.html',
      category: 'valley',
      location: 'Ramgarh, Jharkhand',
      vrLocations: [
        {
          name: 'Valley Overview',
          image: 'patratunigga1.jpg', // fixed filename
          description: 'Welcome to Patratu Valley, a picturesque destination surrounded by hills.'
        },
        {
          name: 'Lake View',
          image: 'patratunigga2.jpg', // fixed filename
          description: 'The serene lake in Patratu Valley offers a perfect spot for reflection.'
        },
        {
          name: 'Hillside',
          image: 'patratunigga3.jpg', // fixed filename
          description: 'From this hillside position, enjoy panoramic views of the entire valley.'
        }
      ]
    }
  ]
};

// Simple search function for hardcoded data
function searchDestinations(query) {
  if (!query) return destinationsData.destinations;
  
  return destinationsData.destinations.filter(destination => 
    destination.name.toLowerCase().includes(query.toLowerCase()) ||
    destination.description.toLowerCase().includes(query.toLowerCase()) ||
    destination.category.toLowerCase().includes(query.toLowerCase()) ||
    destination.location.toLowerCase().includes(query.toLowerCase())
  );
}

// Filter by category
function filterByCategory(category) {
  if (!category) return destinationsData.destinations;
  
  return destinationsData.destinations.filter(destination => 
    destination.category === category
  );
}

// Get all destinations
function getAllDestinations() {
  return destinationsData.destinations;
}
