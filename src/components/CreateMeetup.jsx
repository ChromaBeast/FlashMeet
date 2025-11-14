import { useState } from 'react';
import { createMeetup, MEETUP_CATEGORIES } from '../services/meetupService';
import { useAuth } from '../context/AuthContext';
import { getCurrentLocation } from '../utils/location';
import '../styles/CreateMeetup.css';

const CreateMeetup = ({ onClose, onSuccess }) => {
  const { currentUser } = useAuth();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'coffee',
    address: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Get user's current location
      const location = await getCurrentLocation();

      // Create meetup data
      const meetupData = {
        ...formData,
        creatorId: currentUser.uid,
        creatorName: currentUser.displayName || currentUser.email,
        creatorPhoto: currentUser.photoURL || null,
      };

      // Add address to location if provided
      const userLocation = {
        ...location,
        address: formData.address || null,
      };

      await createMeetup(meetupData, userLocation);

      onSuccess?.();
      onClose();
    } catch (error) {
      console.error('Error creating meetup:', error);
      setError(
        error.message === 'User denied Geolocation'
          ? 'Location access is required to create a meetup'
          : 'Failed to create meetup. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Create New Meetup</h2>
          <button className="close-btn" onClick={onClose}>
            ×
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Category</label>
            <div className="category-grid">
              {MEETUP_CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  className={`category-btn ${
                    formData.category === category.id ? 'active' : ''
                  }`}
                  onClick={() =>
                    setFormData({ ...formData, category: category.id })
                  }
                >
                  <span className="category-icon">{category.icon}</span>
                  <span className="category-label">{category.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Title *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., Coffee at Starbucks"
              required
              maxLength="50"
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Add more details about your meetup..."
              rows="3"
              maxLength="200"
            />
          </div>

          <div className="form-group">
            <label>Meeting Point (optional)</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="e.g., Starbucks Main Street"
              maxLength="100"
            />
          </div>

          <div className="info-box">
            This meetup will be visible to people nearby and will automatically
            expire after 1 hour.
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Creating...' : 'Create Meetup'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateMeetup;
