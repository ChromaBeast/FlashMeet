# FlashMeet - Instant Meetup App

Tired of sending "Where are you?" messages? FlashMeet creates temporary meetups that automatically expire after 1 hour, making it perfect for spontaneous gatherings!

## Features

- **Instant Meetups**: Create meetups that are visible to people nearby
- **Auto-Expiry**: All meetups automatically expire after 1 hour
- **Location-Based**: Find meetups near you with distance filtering
- **Real-Time Updates**: See meetups update live as people join and leave
- **Multiple Categories**:
  - College Break
  - Office Lunch
  - Coffee Hangout
  - Gym Partner
  - Study Group
  - Sports Activity
  - Food Adventure
  - Other

## Tech Stack

- **Frontend**: React with Vite
- **Backend**: Firebase (Authentication, Firestore)
- **Geolocation**: GeoFire Common
- **Routing**: React Router
- **Styling**: Custom CSS

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- A Firebase account

## Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project (or use an existing one)
3. Enable the following services:
   - **Authentication**:
     - Enable Google Sign-In
     - Enable Email/Password Sign-In
   - **Firestore Database**:
     - Create a database in production mode
     - Copy the security rules from `firestore.rules`

4. Get your Firebase configuration:
   - Go to Project Settings > General
   - Scroll down to "Your apps"
   - Click on the web icon (</>)
   - Copy the config object

## Installation

1. Clone the repository:
```bash
git clone https://github.com/ChromaBeast/FlashMeet.git
cd FlashMeet
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```bash
cp .env.example .env
```

4. Add your Firebase configuration to `.env`:
```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

5. Deploy Firestore security rules:
   - Copy the contents of `firestore.rules`
   - Go to Firebase Console > Firestore Database > Rules
   - Paste and publish the rules

## Running the App

Development mode:
```bash
npm run dev
```

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## Usage

1. **Sign In**:
   - Use Google Sign-In or create an account with email/password
   - Allow location access when prompted

2. **Create a Meetup**:
   - Click "Create Meetup" button
   - Select a category
   - Add a title and optional description
   - Add a meeting point (optional)
   - Click "Create Meetup"

3. **Join a Meetup**:
   - Browse nearby meetups on the home page
   - Filter by category and distance
   - Click "Join Now" on any meetup
   - The meetup will show you as a participant

4. **Manage Your Meetups**:
   - Your created meetups are marked with "Your Meetup" badge
   - You can delete your own meetups
   - You can leave meetups you've joined

## Project Structure

```
FlashMeet/
├── src/
│   ├── components/        # React components
│   │   ├── CreateMeetup.jsx
│   │   ├── MeetupCard.jsx
│   │   ├── Navbar.jsx
│   │   └── ProtectedRoute.jsx
│   ├── context/          # React context providers
│   │   └── AuthContext.jsx
│   ├── pages/            # Page components
│   │   ├── Home.jsx
│   │   └── Login.jsx
│   ├── services/         # Firebase services
│   │   ├── firebase.js
│   │   └── meetupService.js
│   ├── styles/           # Component styles
│   │   ├── CreateMeetup.css
│   │   ├── Home.css
│   │   ├── Login.css
│   │   ├── MeetupCard.css
│   │   └── Navbar.css
│   ├── utils/            # Utility functions
│   │   └── location.js
│   ├── App.jsx           # Main app component
│   ├── App.css           # Global styles
│   └── main.jsx          # Entry point
├── .env.example          # Environment variables template
├── firestore.rules       # Firestore security rules
├── package.json
└── README.md
```

## Firestore Data Schema

### Meetups Collection
```javascript
{
  title: string,
  description: string,
  category: string,
  creatorId: string,
  creatorName: string,
  creatorPhoto: string | null,
  location: {
    latitude: number,
    longitude: number,
    geohash: string,
    address: string | null
  },
  participants: array<string>,
  createdAt: timestamp,
  expiresAt: timestamp,
  isActive: boolean
}
```

## Security

- All Firestore operations are protected by security rules
- Users can only delete their own meetups
- Authentication is required for all meetup operations
- Location data is stored securely in Firestore

## Browser Permissions

FlashMeet requires the following browser permissions:
- **Location**: To find nearby meetups and create meetups at your location

## Troubleshooting

**Location not working:**
- Make sure you've allowed location access in your browser
- Check if location services are enabled on your device
- Try refreshing the page

**Meetups not showing:**
- Check your distance filter settings
- Make sure there are active meetups in your area
- Verify your internet connection

**Can't create meetup:**
- Ensure you're logged in
- Check that location access is granted
- Verify your Firebase configuration

## Future Enhancements

- Push notifications for new nearby meetups
- Chat functionality for meetup participants
- User profiles with ratings and reviews
- Custom meetup duration options
- Map view of nearby meetups
- Meetup photos and media sharing

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues and questions, please open an issue on GitHub.

## Acknowledgments

- Built with React and Firebase
- Location services powered by GeoFire
- Icons and emojis from Unicode standard
