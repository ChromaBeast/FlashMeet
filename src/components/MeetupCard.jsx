import { useState } from 'react';
import { formatDistance, calculateDistance } from '../utils/location';
import { joinMeetup, leaveMeetup, deleteMeetup, MEETUP_CATEGORIES } from '../services/meetupService';
import { useAuth } from '../context/AuthContext';
import '../styles/MeetupCard.css';

const MeetupCard = ({ meetup, userLocation }) => {
  const { currentUser } = useAuth();
  const [loading, setLoading] = useState(false);

  const category = MEETUP_CATEGORIES.find((cat) => cat.id === meetup.category);
  const isCreator = currentUser?.uid === meetup.creatorId;
  const isParticipant = meetup.participants?.includes(currentUser?.uid);

  // Calculate distance from user
  const distance = userLocation
    ? calculateDistance(
        userLocation.latitude,
        userLocation.longitude,
        meetup.location.latitude,
        meetup.location.longitude
      )
    : null;

  // Calculate time remaining
  const getTimeRemaining = () => {
    const now = new Date();
    const expires = meetup.expiresAt.toDate();
    const diff = expires - now;
    const minutes = Math.floor(diff / 60000);

    if (minutes < 0) return 'Expired';
    if (minutes < 60) return `${minutes}m left`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m left`;
  };

  const handleJoin = async () => {
    if (!currentUser) return;
    setLoading(true);
    try {
      await joinMeetup(meetup.id, currentUser.uid);
    } catch (error) {
      console.error('Error joining meetup:', error);
      alert('Failed to join meetup');
    } finally {
      setLoading(false);
    }
  };

  const handleLeave = async () => {
    if (!currentUser) return;
    setLoading(true);
    try {
      await leaveMeetup(meetup.id, currentUser.uid);
    } catch (error) {
      console.error('Error leaving meetup:', error);
      alert('Failed to leave meetup');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!isCreator) return;
    if (!confirm('Are you sure you want to delete this meetup?')) return;

    setLoading(true);
    try {
      await deleteMeetup(meetup.id);
    } catch (error) {
      console.error('Error deleting meetup:', error);
      alert('Failed to delete meetup');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="meetup-card">
      <div className="meetup-header">
        <div className="meetup-category">
          <span className="category-icon">{category?.icon}</span>
          <span className="category-label">{category?.label}</span>
        </div>
        <div className="meetup-time">{getTimeRemaining()}</div>
      </div>

      <h3 className="meetup-title">{meetup.title}</h3>
      {meetup.description && (
        <p className="meetup-description">{meetup.description}</p>
      )}

      <div className="meetup-info">
        <div className="info-item">
          <span className="info-icon">📍</span>
          <span>
            {distance !== null ? formatDistance(distance) : 'Unknown distance'}
          </span>
        </div>
        <div className="info-item">
          <span className="info-icon">👥</span>
          <span>{meetup.participants?.length || 0} joined</span>
        </div>
      </div>

      {meetup.location.address && (
        <div className="meetup-location">{meetup.location.address}</div>
      )}

      <div className="meetup-actions">
        {isCreator ? (
          <button
            className="btn btn-delete"
            onClick={handleDelete}
            disabled={loading}
          >
            Delete Meetup
          </button>
        ) : isParticipant ? (
          <button
            className="btn btn-secondary"
            onClick={handleLeave}
            disabled={loading}
          >
            Leave
          </button>
        ) : (
          <button
            className="btn btn-primary"
            onClick={handleJoin}
            disabled={loading}
          >
            Join Now
          </button>
        )}
      </div>

      {isCreator && <div className="creator-badge">Your Meetup</div>}
    </div>
  );
};

export default MeetupCard;
