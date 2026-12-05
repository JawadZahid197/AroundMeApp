export const CATEGORIES = ['All', 'Study spot', 'Cafe', 'Park', 'Food', 'Hangout'];
export const USER = { name: 'Jawad Zahid', email: 'jawad@example.com', joined: 'Joined Dec 2026' };

const photos = id => [1, 2, 3].map(n => `https://picsum.photos/seed/${id}${n}/800/600`);

// Shaped like the future Supabase tables (places, comments); likes/bookmarks are flags for now.
export const PLACES = [
  { id: 'p1', name: 'Quiet Corner Library Cafe', category: 'Study spot', tone: '#CFE3DC', icon: 'book-open-variant',
    description: 'Silent upper floor with long desks, plenty of sockets and fast Wi-Fi. Opens early and stays calm even during exam weeks. The staff do not mind if you stay for hours.',
    location: 'Gulberg III, Lahore', distance: '1.2 km', likes: 42, comments: 3, liked: true, saved: true, owner: 'Ayesha K.', mine: false, photos: photos('p1') },
  { id: 'p2', name: 'Chai Tapri on Canal Road', category: 'Cafe', tone: '#F6E3B8', icon: 'coffee',
    description: 'Cheap, strong doodh patti and fresh parathas. Open-air seating under neem trees, best after 6 pm when the heat drops.',
    location: 'Canal Road, Lahore', distance: '2.4 km', likes: 87, comments: 12, liked: false, saved: true, owner: 'Hamza R.', mine: false, photos: photos('p2') },
  { id: 'p3', name: 'Jilani Park Walking Track', category: 'Park', tone: '#D5E8C8', icon: 'tree',
    description: 'Shaded 1.2 km loop with clean benches and a quiet corner near the pond for reading.',
    location: 'Race Course, Lahore', distance: '3.1 km', likes: 31, comments: 5, liked: false, saved: false, owner: 'Jawad Zahid', mine: true, photos: photos('p3') },
  { id: 'p4', name: 'Anarkali Food Street Stall 14', category: 'Food', tone: '#F4D3C7', icon: 'food',
    description: 'Hidden seekh kebab stall with student-friendly prices. Go before 8 pm to avoid the queue.',
    location: 'Anarkali, Lahore', distance: '5.6 km', likes: 64, comments: 9, liked: true, saved: false, owner: 'Sara M.', mine: false, photos: photos('p4') },
  { id: 'p5', name: 'Rooftop Reading Lounge', category: 'Hangout', tone: '#D6D9F0', icon: 'sofa',
    description: 'Bean bags, board games and a sunset view. Small entry fee, good for groups of four to six.',
    location: 'Model Town, Lahore', distance: '4.0 km', likes: 19, comments: 2, liked: false, saved: false, owner: 'Jawad Zahid', mine: true, photos: photos('p5') },
];

export const COMMENTS = [
  { id: 'c1', user: 'Sara M.', time: '2h ago', text: 'Went here yesterday, really peaceful. Bring a charger anyway.' },
  { id: 'c2', user: 'Hamza R.', time: '5h ago', text: 'Is it open on Sundays?' },
  { id: 'c3', user: 'Ayesha K.', time: '4h ago', text: 'Yes, 9 am to 10 pm every day.' },
];
