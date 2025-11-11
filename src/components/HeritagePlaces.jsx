import { useState, useEffect } from 'react';
import { MapPin, ChevronLeft, ChevronRight, X, Clock, Star } from 'lucide-react';

const HeritagePlaces = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedPlace, setSelectedPlace] = useState(null);

  const heritagePlaces = [
    {
      id: 1,
      name: 'Hampi',
      location: 'Vijayanagara District',
      image: 'https://tse2.mm.bing.net/th/id/OIP.yurcXJwWt5CgaAwqwV7PZgHaEP?cb=ucfimgc2&rs=1&pid=ImgDetMain&o=7&rm=3w=800',
      description: `Hampi, the capital of the Vijayanagara Empire, is one of India's most magnificent historical sites. This UNESCO World Heritage Site is spread over 26 square kilometers and contains more than 1,600 surviving remains of the last great Hindu kingdom in South India. The ruins include ancient temples, royal complexes, aquatic structures, and market streets. The Virupaksha Temple, dedicated to Lord Shiva, is still an active place of worship. The Vittala Temple complex is famous for its stone chariot and musical pillars. Hampi's boulder-strewn landscape, with the Tungabhadra River flowing through it, creates a surreal and magical atmosphere that transports visitors back to the 14th century.`,
      bestTime: 'October to March',
      rating: 4.8,
      highlights: ['Virupaksha Temple', 'Vittala Temple', 'Lotus Mahal', 'Elephant Stables']
    },
    {
      id: 2,
      name: 'Mysore Palace',
      location: 'Mysuru',
      image: 'https://tse1.mm.bing.net/th/id/OIP.EGEpRYUBaQwJbZNW56762gHaE0?cb=ucfimgc2&rs=1&pid=ImgDetMain&o=7&rm=3w=800',
      description: `The Mysore Palace, also known as Amba Vilas Palace, is one of the most magnificent and largest palaces in India. This architectural marvel is the official residence of the Wadiyar dynasty, which ruled the Kingdom of Mysore for over 600 years. The current palace was built between 1897 and 1912, combining Hindu, Muslim, Rajput, and Gothic architectural styles. The palace is illuminated with nearly 100,000 light bulbs during the Dasara festival, creating a breathtaking spectacle. Inside, visitors can admire the ornate Durbar Hall, the Golden Throne, intricate carvings, beautiful paintings, and a collection of royal artifacts. The palace complex also includes temples, gardens, and courtyards that showcase the opulence of the royal era.`,
      bestTime: 'October to March',
      rating: 4.7,
      highlights: ['Durbar Hall', 'Golden Throne', 'Dasara Celebrations', 'Royal Artifacts']
    },
    {
      id: 3,
      name: 'Badami Cave Temples',
      location: 'Bagalkot District',
      image: 'https://tse1.mm.bing.net/th/id/OIP.r1G_UQg-j-XolvH7V1ZFgwHaEA?cb=ucfimgc2&rs=1&pid=ImgDetMain&o=7&rm=3w=800',
      description: `The Badami Cave Temples are a complex of four cave temples carved out of the soft sandstone cliffs in the 6th and 7th centuries. These rock-cut temples represent some of the earliest examples of Hindu temple architecture in South India. The caves are dedicated to Hindu deities - Lord Shiva, Lord Vishnu, and Jain Tirthankaras. The intricate carvings, sculptures, and frescoes depict various mythological scenes, deities, and royal processions. The caves are numbered 1 to 4, with Cave 3 being the largest and most elaborate, featuring an 18-armed Nataraja (dancing Shiva) and various avatars of Vishnu. The Agastya Lake at the base of the caves adds to the scenic beauty, and the surrounding red sandstone cliffs create a dramatic backdrop.`,
      bestTime: 'October to March',
      rating: 4.6,
      highlights: ['Cave 3 (Largest)', 'Nataraja Sculpture', 'Agastya Lake', 'Rock-cut Architecture']
    },
    {
      id: 4,
      name: 'Belur and Halebidu',
      location: 'Hassan District',
      image: 'https://tse3.mm.bing.net/th/id/OIP.QXGulg-whBkpetaj_kC8gwHaE8?cb=ucfimgc2&w=1200&h=801&rs=1&pid=ImgDetMain&o=7&rm=3w=800',
      description: `Belur and Halebidu are twin temple towns that showcase the pinnacle of Hoysala architecture. The Chennakeshava Temple in Belur, built in the 12th century, is renowned for its intricate stone carvings that cover every inch of the temple walls. The temple features 48 pillars, each uniquely carved, and the famous "Darpana Sundari" (lady with mirror) sculpture. Halebidu, the ancient capital of the Hoysala Empire, houses the Hoysaleswara Temple dedicated to Lord Shiva. This temple is considered one of the finest examples of Hoysala architecture, with its star-shaped platform, detailed friezes depicting Hindu epics, and thousands of sculptures. The craftsmanship is so fine that the carvings appear to be made of soap rather than stone.`,
      bestTime: 'October to March',
      rating: 4.7,
      highlights: ['Chennakeshava Temple', 'Darpana Sundari', 'Hoysaleswara Temple', 'Intricate Carvings']
    },
    {
      id: 5,
      name: 'Gol Gumbaz',
      location: 'Vijayapura (Bijapur)',
      image: 'https://th.bing.com/th/id/OIP.hwn313IymVzuyA8jbK4QEgHaE8?w=290&h=193&c=7&r=0&o=7&cb=ucfimgc2&dpr=1.3&pid=1.7&rm=3w=800',
      description: `Gol Gumbaz, meaning "Round Dome", is the mausoleum of Mohammed Adil Shah, the seventh Sultan of the Adil Shahi dynasty. This architectural marvel, completed in 1656, is famous for its massive dome, which is the second largest dome in the world (after St. Peter's Basilica in Rome) and the largest in India. The structure stands 51 meters tall and has a diameter of 37 meters. The most remarkable feature is the "Whispering Gallery" - a circular gallery where even the slightest whisper can be heard clearly on the opposite side, 37 meters away. The acoustics of this gallery are so perfect that a sound echoes seven times. The monument is built in the Deccan Indo-Islamic style and features four minarets at its corners.`,
      bestTime: 'October to March',
      rating: 4.5,
      highlights: ['Whispering Gallery', 'Second Largest Dome', 'Adil Shahi Architecture', 'Acoustic Phenomenon']
    },
    {
      id: 6,
      name: 'Pattadakal',
      location: 'Bagalkot District',
      image: 'https://th.bing.com/th/id/OIP.RKU5qxbztRBeC1YZwbqOcgHaEK?w=273&h=180&c=7&r=0&o=7&cb=ucfimgc2&dpr=1.3&pid=1.7&rm=3w=800',
      description: `Pattadakal is a UNESCO World Heritage Site and was the coronation site for the Chalukya kings. This complex of 10 major temples, built in the 7th and 8th centuries, represents a harmonious blend of northern (Nagara) and southern (Dravidian) architectural styles. The Virupaksha Temple, built by Queen Lokamahadevi to commemorate her husband's victory, is the largest and most elaborate. The Mallikarjuna Temple, Papanatha Temple, and Sangameshwara Temple are other significant structures. The temples feature intricate carvings depicting scenes from the Ramayana, Mahabharata, and Puranas. The architectural experimentation at Pattadakal influenced temple construction throughout South India for centuries.`,
      bestTime: 'October to March',
      rating: 4.6,
      highlights: ['Virupaksha Temple', 'UNESCO Site', 'Chalukya Architecture', 'Coronation Site']
    },
    {
      id: 7,
      name: 'Srirangapatna',
      location: 'Mandya District',
      image: 'https://th.bing.com/th/id/OIP.Eg3o90Yc5JXykxrVmfz4JAHaET?w=309&h=180&c=7&r=0&o=7&cb=ucfimgc2&dpr=1.3&pid=1.7&rm=3w=800',
      description: `Srirangapatna is an island town in the Kaveri River, famous as the capital of Tipu Sultan, the "Tiger of Mysore". This historic town is home to the magnificent Ranganathaswamy Temple, one of the largest temple complexes in Karnataka. The town is dotted with monuments from Tipu Sultan's era, including his summer palace (Daria Daulat Bagh), the Gumbaz (his mausoleum), and the fort. The Ranganathaswamy Temple, dedicated to Lord Vishnu, is built in the Dravidian style and features beautiful carvings and a massive gopuram. The town also has the remains of Tipu Sultan's fort, where he died fighting the British in 1799. The island setting, surrounded by the Kaveri River, adds to the town's charm and historical significance.`,
      bestTime: 'October to March',
      rating: 4.5,
      highlights: ['Ranganathaswamy Temple', 'Tipu Sultan\'s Palace', 'Gumbaz', 'Historic Fort']
    },
    {
      id: 8,
      name: 'Aihole',
      location: 'Bagalkot District',
      image: 'https://th.bing.com/th/id/OIP.bpGjavF6V-vAvyOry1dp7QHaGu?w=194&h=180&c=7&r=0&o=7&cb=ucfimgc2&dpr=1.3&pid=1.7&rm=3w=800',
      description: `Aihole is often called the "Cradle of Indian Temple Architecture" as it served as a laboratory for early temple construction experiments. This ancient site has over 125 temples and monuments dating from the 4th to 12th centuries, built by the Chalukya dynasty. The Durga Temple, with its apsidal plan and elaborate carvings, is the most famous. The Lad Khan Temple, one of the oldest, showcases early structural temple architecture. Aihole's temples display various architectural styles and experiments that later influenced temple design across India. The site includes Hindu, Jain, and Buddhist monuments, making it a unique repository of diverse religious architecture. The intricate carvings, varied temple plans, and architectural innovations make Aihole a must-visit for architecture enthusiasts.`,
      bestTime: 'October to March',
      rating: 4.6,
      highlights: ['Durga Temple', 'Lad Khan Temple', '125+ Temples', 'Architectural Laboratory']
    },
    {
      id: 9,
      name: 'Shravanabelagola',
      location: 'Hassan District',
      image: 'https://th.bing.com/th/id/OIP.o-hukeGH4n2VrUPfQuG7GwHaGE?w=234&h=192&c=7&r=0&o=7&cb=ucfimgc2&dpr=1.3&pid=1.7&rm=3w=800',
      description: `Shravanabelagola is one of the most important Jain pilgrimage centers in India, famous for the colossal monolithic statue of Lord Bahubali (Gommateshwara). This 57-foot tall statue, carved from a single block of granite, is the world's largest monolithic stone statue. It was erected in 981 AD by Chamundaraya, a minister of the Ganga dynasty. The statue stands on Vindhyagiri Hill and can be reached by climbing 614 steps. The Mahamastakabhisheka (grand anointing ceremony) is held here once every 12 years, where the statue is bathed with milk, saffron, ghee, and other sacred substances. The town has numerous Jain temples, basadis (Jain shrines), and inscriptions that provide insights into Jain history and culture. The peaceful atmosphere and spiritual significance make it a unique heritage destination.`,
      bestTime: 'October to March',
      rating: 4.7,
      highlights: ['Gommateshwara Statue', 'World\'s Largest Monolith', 'Jain Pilgrimage', 'Mahamastakabhisheka']
    },
    {
      id: 10,
      name: 'Chitradurga Fort',
      location: 'Chitradurga District',
      image: 'https://th.bing.com/th/id/OIP.RKQF64pwv-L8AH0nBEiaugHaGu?w=201&h=183&c=7&r=0&o=7&cb=ucfimgc2&dpr=1.3&pid=1.7&rm=3w=800',
      description: `Chitradurga Fort, also known as "Kallina Kote" (Stone Fortress), is a massive fortification spread across several hills. Built between the 10th and 18th centuries, this fort has 19 gateways, 38 posterior entrances, 35 secret entrances, and four invisible passages. The fort was the stronghold of the Nayakas of Chitradurga and later the Marathas. The fort complex includes temples, granaries, oil storage areas, and water tanks. The most famous legend associated with the fort is that of Onake Obavva, a woman who single-handedly killed Hyder Ali's soldiers using an onake (pestle) when they tried to enter through a secret passage. The fort's strategic location, massive walls, and intricate defense systems make it one of the most impressive hill forts in Karnataka. The panoramic views from the fort are breathtaking.`,
      bestTime: 'October to March',
      rating: 4.5,
      highlights: ['19 Gateways', 'Onake Obavva Legend', 'Hill Fort', 'Strategic Defense']
    }
  ];

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % heritagePlaces.length);
    }, 3000); // Change slide every 3 seconds

    return () => clearInterval(interval);
  }, [heritagePlaces.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? heritagePlaces.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === heritagePlaces.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Discover Beautiful <span className="text-orange-600">Heritage Places</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experience the rich culture, heritage, and architectural marvels of Karnataka
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Carousel */}
          <div className="relative h-[500px] md:h-[600px] rounded-2xl overflow-hidden shadow-2xl">
            {heritagePlaces.map((place, index) => (
              <div
                key={place.id}
                className={`absolute inset-0 transition-opacity duration-1000 ${
                  index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
                }`}
                onClick={() => setSelectedPlace(place)}
              >
                <div className="relative w-full h-full cursor-pointer group">
                  {/* Background Image */}
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                    style={{
                      backgroundImage: `url(${place.image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center'
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20"></div>
                  </div>

                  {/* Content Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="w-5 h-5 text-orange-400" />
                      <span className="text-sm font-medium text-orange-300">{place.location}</span>
                    </div>
                    <h3 className="text-4xl md:text-5xl font-bold mb-3">{place.name}</h3>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex items-center gap-1">
                        <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                        <span className="font-semibold">{place.rating}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm">Best: {place.bestTime}</span>
                      </div>
                    </div>
                    <p className="text-lg text-white/90 mb-4 line-clamp-2">
                      {place.description.substring(0, 150)}...
                    </p>
                    <button className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors font-semibold">
                      Read More
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* Navigation Arrows */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                goToPrevious();
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                goToNext();
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
              aria-label="Next"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {heritagePlaces.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex
                    ? 'bg-orange-500 w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedPlace && (
        <div 
          className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedPlace(null)}
        >
          <div 
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="relative h-64 bg-cover bg-center rounded-t-2xl" style={{ backgroundImage: `url(${selectedPlace.image})` }}>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent rounded-t-2xl"></div>
              <button
                onClick={() => setSelectedPlace(null)}
                className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors z-10"
                aria-label="Close"
              >
                <X className="w-6 h-6 text-white" />
              </button>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-5 h-5 text-orange-400" />
                  <span className="text-sm font-medium text-orange-300">{selectedPlace.location}</span>
                </div>
                <h3 className="text-4xl font-bold mb-2">{selectedPlace.name}</h3>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    <span className="font-semibold">{selectedPlace.rating}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>Best Time: {selectedPlace.bestTime}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-8">
              <h4 className="text-2xl font-bold text-gray-800 mb-4">About {selectedPlace.name}</h4>
              <p className="text-gray-700 leading-relaxed text-lg mb-6">
                {selectedPlace.description}
              </p>

              <div className="border-t border-gray-200 pt-6">
                <h5 className="text-xl font-bold text-gray-800 mb-4">Key Highlights</h5>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {selectedPlace.highlights.map((highlight, index) => (
                    <div
                      key={index}
                      className="px-4 py-2 bg-orange-50 border-2 border-orange-200 rounded-lg text-center text-gray-700 font-medium"
                    >
                      {highlight}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default HeritagePlaces;

