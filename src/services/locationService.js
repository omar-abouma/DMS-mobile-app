// src/services/locationService.js
// Automatic background location tracking for DMS Trader App

import { Platform } from 'react-native';
import Geolocation from '@react-native-community/geolocation';
import BackgroundFetch from 'react-native-background-fetch';
import { storage } from './storage';
import { STORAGE_KEYS, API_BASE_URL } from '../config/constants';

// ============================================
// CONSTANTS
// ============================================
const SEND_INTERVAL = 5 * 60 * 1000; // 5 minutes
const MIN_ACCURACY = 100; // meters
const MIN_DISTANCE = 50; // meters

// Location storage keys (will use STORAGE_KEYS from constants)
const LOCATION_KEYS = {
  CACHED_LOCATIONS: STORAGE_KEYS.CACHED_LOCATIONS || 'dms_cached_locations',
  LAST_LOCATION: STORAGE_KEYS.LAST_LOCATION || 'dms_last_location',
  IS_TRACKING: STORAGE_KEYS.IS_TRACKING || 'dms_is_tracking',
};

// ============================================
// LOCATION SERVICE
// ============================================
class LocationService {
  constructor() {
    this.watchId = null;
    this.intervalId = null;
    this.locationQueue = [];
    this.isTracking = false;
    this.lastLocation = null;
  }

  // ============================================
  // INITIALIZE - Called on app start
  // ============================================
  initialize = async () => {
    try {
      // Check if user is logged in using your storage service
      const isLoggedIn = await storage.isLoggedIn();
      if (!isLoggedIn) {
        console.log('📍 No token - Location tracking skipped');
        return;
      }

      // Request permissions
      const hasPermission = await this.requestPermissions();
      if (!hasPermission) {
        console.log('📍 No location permission');
        return;
      }

      // Check if already tracking
      const isTracking = await storage.get(LOCATION_KEYS.IS_TRACKING);
      if (isTracking) {
        console.log('📍 Location tracking already running');
        return;
      }

      // Start tracking
      await this.startTracking();
      
      console.log('📍 Location tracking initialized');
    } catch (error) {
      console.error('📍 Init error:', error);
    }
  };

  // ============================================
  // REQUEST PERMISSIONS
  // ============================================
  requestPermissions = async () => {
    try {
      if (Platform.OS === 'android') {
        const granted = await Geolocation.requestAuthorization('always');
        return granted === 'granted';
      } else if (Platform.OS === 'ios') {
        const granted = await Geolocation.requestAuthorization('always');
        return granted === 'granted';
      }
      return false;
    } catch (error) {
      console.error('📍 Permission error:', error);
      return false;
    }
  };

  // ============================================
  // START TRACKING
  // ============================================
  startTracking = async () => {
    if (this.isTracking) return;

    try {
      // 1. Setup background fetch
      await this.setupBackgroundFetch();

      // 2. Start foreground location watch
      this.startWatching();

      // 3. Start periodic send
      this.startPeriodicSend();

      // 4. Send any cached locations
      await this.sendCachedLocations();

      this.isTracking = true;
      await storage.set(LOCATION_KEYS.IS_TRACKING, true);

      console.log('📍 Tracking started');
    } catch (error) {
      console.error('📍 Start tracking error:', error);
    }
  };

  // ============================================
  // BACKGROUND FETCH
  // ============================================
  setupBackgroundFetch = async () => {
    try {
      await BackgroundFetch.configure({
        minimumFetchInterval: 10, // Minutes
        stopOnTerminate: false,
        startOnBoot: true,
        enableHeadless: true,
        requiredNetworkType: BackgroundFetch.NETWORK_TYPE_ANY,
      }, async (taskId) => {
        // This runs in background
        await this.getAndSendLocation();
        BackgroundFetch.finish(taskId);
      });

      console.log('📍 Background fetch ready');
    } catch (error) {
      console.error('📍 Background fetch error:', error);
    }
  };

  // ============================================
  // FOREGROUND LOCATION WATCH
  // ============================================
  startWatching = () => {
    if (this.watchId) {
      Geolocation.clearWatch(this.watchId);
    }

    this.watchId = Geolocation.watchPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        
        // Skip poor accuracy
        if (accuracy > MIN_ACCURACY) return;

        // Skip if not moved enough
        if (this.lastLocation) {
          const distance = this.calculateDistance(
            this.lastLocation.latitude,
            this.lastLocation.longitude,
            latitude,
            longitude
          );
          if (distance < MIN_DISTANCE) return;
        }

        // Queue location
        this.queueLocation(latitude, longitude, accuracy);
      },
      (error) => {
        console.warn('📍 Watch error:', error);
      },
      {
        enableHighAccuracy: true,
        distanceFilter: MIN_DISTANCE,
        interval: 30000,
        fastestInterval: 10000,
      }
    );

    console.log('📍 Watching location');
  };

  // ============================================
  // GET AND SEND LOCATION (Background)
  // ============================================
  getAndSendLocation = async () => {
    try {
      const position = await this.getCurrentPosition();
      if (position) {
        const { latitude, longitude, accuracy } = position.coords;
        if (accuracy <= MIN_ACCURACY) {
          await this.queueLocation(latitude, longitude, accuracy);
          await this.sendQueuedLocations();
        }
      }
    } catch (error) {
      console.warn('📍 Background location error:', error);
    }
  };

  // ============================================
  // GET CURRENT POSITION
  // ============================================
  getCurrentPosition = () => {
    return new Promise((resolve, reject) => {
      Geolocation.getCurrentPosition(
        resolve,
        reject,
        {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 60000,
        }
      );
    });
  };

  // ============================================
  // QUEUE LOCATION
  // ============================================
  queueLocation = async (latitude, longitude, accuracy) => {
    const location = {
      latitude: parseFloat(latitude.toFixed(7)),
      longitude: parseFloat(longitude.toFixed(7)),
      accuracy: Math.round(accuracy || 0),
      timestamp: new Date().toISOString(),
    };

    this.locationQueue.push(location);
    this.lastLocation = location;

    // Save last location using your storage service
    await storage.set(LOCATION_KEYS.LAST_LOCATION, location);

    // Auto-send if queue is large
    if (this.locationQueue.length >= 3) {
      await this.sendQueuedLocations();
    }
  };

  // ============================================
  // SEND QUEUED LOCATIONS TO SERVER
  // ============================================
  sendQueuedLocations = async () => {
    if (this.locationQueue.length === 0) return;

    const locations = [...this.locationQueue];
    this.locationQueue = [];

    // Get latest location
    const latest = locations[locations.length - 1];

    try {
      const response = await this.sendToServer(
        latest.latitude,
        latest.longitude,
        latest.accuracy
      );

      if (response && response.success) {
        console.log(`📍 Sent ${locations.length} locations`);
        await storage.remove(LOCATION_KEYS.CACHED_LOCATIONS);
      } else {
        await this.cacheLocations(locations);
      }
    } catch (error) {
      console.warn('📍 Send error:', error);
      await this.cacheLocations(locations);
    }
  };

  // ============================================
  // SEND TO SERVER - USING YOUR API_BASE_URL
  // ============================================
  sendToServer = async (latitude, longitude, accuracy) => {
    try {
      // Get token using your storage service
      const token = await storage.get(STORAGE_KEYS.ACCESS_TOKEN);
      if (!token) {
        throw new Error('No token');
      }

      const url = `${API_BASE_URL}/trader/location/update/`;
      
      console.log('📍 Sending location to:', url);

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          latitude,
          longitude,
          accuracy,
          source: 'gps',
        }),
      });

      const data = await response.json();
      return data;
    } catch (error) {
      console.warn('📍 Server error:', error);
      throw error;
    }
  };

  // ============================================
  // CACHE LOCATIONS (Offline)
  // ============================================
  cacheLocations = async (locations) => {
    try {
      const existing = await storage.get(LOCATION_KEYS.CACHED_LOCATIONS);
      const cached = existing || [];
      const merged = [...cached, ...locations];
      const trimmed = merged.slice(-100);
      
      await storage.set(LOCATION_KEYS.CACHED_LOCATIONS, trimmed);
    } catch (error) {
      console.error('📍 Cache error:', error);
    }
  };

  // ============================================
  // SEND CACHED LOCATIONS (Retry)
  // ============================================
  sendCachedLocations = async () => {
    try {
      const cached = await storage.get(LOCATION_KEYS.CACHED_LOCATIONS);
      if (!cached || cached.length === 0) return;

      const latest = cached[cached.length - 1];
      await this.sendToServer(latest.latitude, latest.longitude, latest.accuracy);

      await storage.remove(LOCATION_KEYS.CACHED_LOCATIONS);
      console.log(`📍 Sent ${cached.length} cached locations`);
    } catch (error) {
      console.warn('📍 Send cached error:', error);
    }
  };

  // ============================================
  // PERIODIC SEND (Every 5 minutes)
  // ============================================
  startPeriodicSend = () => {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }

    this.intervalId = setInterval(async () => {
      if (this.locationQueue.length > 0) {
        await this.sendQueuedLocations();
      }
    }, SEND_INTERVAL);

    console.log('📍 Periodic send ready');
  };

  // ============================================
  // CALCULATE DISTANCE (Haversine)
  // ============================================
  calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371e3;
    const φ1 = lat1 * Math.PI / 180;
    const φ2 = lat2 * Math.PI / 180;
    const Δφ = (lat2 - lat1) * Math.PI / 180;
    const Δλ = (lon2 - lon1) * Math.PI / 180;

    const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
              Math.cos(φ1) * Math.cos(φ2) *
              Math.sin(Δλ/2) * Math.sin(Δλ/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

    return R * c;
  };

  // ============================================
  // GET LAST LOCATION
  // ============================================
  getLastLocation = async () => {
    try {
      return await storage.get(LOCATION_KEYS.LAST_LOCATION);
    } catch {
      return null;
    }
  };

  // ============================================
  // GET TRACKING STATUS
  // ============================================
  getTrackingStatus = async () => {
    try {
      return await storage.get(LOCATION_KEYS.IS_TRACKING) || false;
    } catch {
      return false;
    }
  };

  // ============================================
  // STOP TRACKING (Optional - for logout)
  // ============================================
  stopTracking = async () => {
    try {
      if (this.watchId) {
        Geolocation.clearWatch(this.watchId);
        this.watchId = null;
      }

      if (this.intervalId) {
        clearInterval(this.intervalId);
        this.intervalId = null;
      }

      await BackgroundFetch.stop();

      this.isTracking = false;
      await storage.set(LOCATION_KEYS.IS_TRACKING, false);
      
      console.log('📍 Tracking stopped');
    } catch (error) {
      console.error('📍 Stop error:', error);
    }
  };
}

export default new LocationService();