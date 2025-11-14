import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { subscribeToActiveMeetups } from '../services/meetupService';
import { getCurrentLocation, calculateDistance } from '../utils/location';
import MeetupCard from '../components/MeetupCard';
import CreateMeetup from '../components/CreateMeetup';
import Navbar from '../components/Navbar';
import '../styles/Home.css';

const Home = () => {
  const { currentUser } = useAuth();
  const [meetups, setMeetups] = useState([]);
  const [filteredMeetups, setFilteredMeetups] = useState([]);
  const [userLocation, setUserLocation] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [locationError, setLocationError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [maxDistance, setMaxDistance] = useState(10); // km

  // Get user location on mount
  useEffect(() => {
    const getLocation = async () => {
      try {
        const location = await getCurrentLocation();
        setUserLocation(location);
        setLocationError('');
      } catch (error) {
        console.error('Error getting location:', error);
        setLocationError(
          'Unable to get your location. Please enable location services.'
        );
      }
    };

    getLocation();
  }, []);

  // Subscribe to meetups
  useEffect(() => {
    const unsubscribe = subscribeToActiveMeetups((newMeetups) => {
      setMeetups(newMeetups);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Filter and sort meetups
  useEffect(() => {
    if (!userLocation) {
      setFilteredMeetups(meetups);
      return;
    }

    let filtered = meetups.filter((meetup) => {
      // Filter by distance
      const distance = calculateDistance(
        userLocation.latitude,
        userLocation.longitude,
        meetup.location.latitude,
        meetup.location.longitude
      );

      if (distance > maxDistance) return false;

      // Filter by category
      if (selectedCategory !== 'all' && meetup.category !== selectedCategory) {
        return false;
      }

      return true;
    });

    // Sort by distance
    filtered.sort((a, b) => {
      const distanceA = calculateDistance(
        userLocation.latitude,
        userLocation.longitude,
        a.location.latitude,
        a.location.longitude
      );
      const distanceB = calculateDistance(
        userLocation.latitude,
        userLocation.longitude,
        b.location.latitude,
        b.location.longitude
      );
      return distanceA - distanceB;
    });

    setFilteredMeetups(filtered);
  }, [meetups, userLocation, selectedCategory, maxDistance]);

  return (
    <div className="home-container">
      <Navbar />

      <div className="home-content">
        <div className="home-header">
          <div>
            <h1>Nearby Meetups</h1>
            <p>Join instant meetups happening around you</p>
          </div>
          <button
            className="btn btn-primary btn-create"
            onClick={() => setShowCreateModal(true)}
          >
            + Create Meetup
          </button>
        </div>

        {locationError && (
          <div className="alert alert-warning">{locationError}</div>
        )}

        <div className="filters">
          <div className="filter-group">
            <label>Category:</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="all">All Categories</option>
              <option value="college">College Break</option>
              <option value="lunch">Office Lunch</option>
              <option value="coffee">Coffee Hangout</option>
              <option value="gym">Gym Partner</option>
              <option value="study">Study Group</option>
              <option value="sports">Sports Activity</option>
              <option value="food">Food Adventure</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Max Distance:</label>
            <select
              value={maxDistance}
              onChange={(e) => setMaxDistance(Number(e.target.value))}
            >
              <option value="1">1 km</option>
              <option value="3">3 km</option>
              <option value="5">5 km</option>
              <option value="10">10 km</option>
              <option value="25">25 km</option>
              <option value="50">50 km</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="loading">Loading meetups...</div>
        ) : filteredMeetups.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📍</div>
            <h3>No meetups nearby</h3>
            <p>Be the first to create a meetup in your area!</p>
            <button
              className="btn btn-primary"
              onClick={() => setShowCreateModal(true)}
            >
              Create Meetup
            </button>
          </div>
        ) : (
          <div className="meetups-grid">
            {filteredMeetups.map((meetup) => (
              <MeetupCard
                key={meetup.id}
                meetup={meetup}
                userLocation={userLocation}
              />
            ))}
          </div>
        )}
      </div>

      {showCreateModal && (
        <CreateMeetup
          onClose={() => setShowCreateModal(false)}
          onSuccess={() => {
            // Meetups will update automatically via the real-time listener
          }}
        />
      )}
    </div>
  );
};

export default Home;
