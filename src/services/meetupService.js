import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  onSnapshot,
  arrayUnion,
  arrayRemove,
  Timestamp,
} from 'firebase/firestore';
import { db } from './firebase';
import { getGeohash } from '../utils/location';

const MEETUPS_COLLECTION = 'meetups';

// Create a new meetup
export const createMeetup = async (meetupData, userLocation) => {
  const { latitude, longitude } = userLocation;
  const geohash = getGeohash(latitude, longitude);

  // Set expiry time to 1 hour from now
  const expiresAt = new Date();
  expiresAt.setHours(expiresAt.getHours() + 1);

  const meetup = {
    ...meetupData,
    location: {
      latitude,
      longitude,
      geohash,
    },
    participants: [meetupData.creatorId],
    createdAt: Timestamp.now(),
    expiresAt: Timestamp.fromDate(expiresAt),
    isActive: true,
  };

  const docRef = await addDoc(collection(db, MEETUPS_COLLECTION), meetup);
  return docRef.id;
};

// Subscribe to active meetups (real-time)
export const subscribeToActiveMeetups = (callback) => {
  const now = Timestamp.now();
  const q = query(
    collection(db, MEETUPS_COLLECTION),
    where('isActive', '==', true),
    where('expiresAt', '>', now)
  );

  return onSnapshot(q, (snapshot) => {
    const meetups = [];
    snapshot.forEach((doc) => {
      meetups.push({
        id: doc.id,
        ...doc.data(),
      });
    });
    callback(meetups);
  });
};

// Join a meetup
export const joinMeetup = async (meetupId, userId) => {
  const meetupRef = doc(db, MEETUPS_COLLECTION, meetupId);
  await updateDoc(meetupRef, {
    participants: arrayUnion(userId),
  });
};

// Leave a meetup
export const leaveMeetup = async (meetupId, userId) => {
  const meetupRef = doc(db, MEETUPS_COLLECTION, meetupId);
  await updateDoc(meetupRef, {
    participants: arrayRemove(userId),
  });
};

// Delete a meetup (only creator can delete)
export const deleteMeetup = async (meetupId) => {
  const meetupRef = doc(db, MEETUPS_COLLECTION, meetupId);
  await deleteDoc(meetupRef);
};

// Mark meetup as inactive
export const deactivateMeetup = async (meetupId) => {
  const meetupRef = doc(db, MEETUPS_COLLECTION, meetupId);
  await updateDoc(meetupRef, {
    isActive: false,
  });
};

// Get meetup categories
export const MEETUP_CATEGORIES = [
  { id: 'college', label: 'College Break', icon: '🎓' },
  { id: 'lunch', label: 'Office Lunch', icon: '🍱' },
  { id: 'coffee', label: 'Coffee Hangout', icon: '☕' },
  { id: 'gym', label: 'Gym Partner', icon: '💪' },
  { id: 'study', label: 'Study Group', icon: '📚' },
  { id: 'sports', label: 'Sports Activity', icon: '⚽' },
  { id: 'food', label: 'Food Adventure', icon: '🍔' },
  { id: 'other', label: 'Other', icon: '🎉' },
];
