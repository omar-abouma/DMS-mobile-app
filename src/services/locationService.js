// src/services/locationService.js
// SILENT BACKGROUND TRACKING - USING @react-native-community/geolocation

import { PermissionsAndroid, AppState, Platform } from 'react-native';
// ✅ Badilisha kutoka react-native-geolocation-service
import Geolocation from '@react-native-community/geolocation';
import { storage } from './storage';
import { STORAGE_KEYS, API_BASE_URL } from '../config/constants';

// ============================================
// CONSTANTS
// ============================================

const SEND_INTERVAL = 30 * 1000; // 30 seconds
const MIN_ACCURACY = 500; // 500 meters
const MIN_DISTANCE = 0;

// ============================================
// SILENT LOCATION SERVICE
// ============================================

class LocationService {
  constructor() {
    this.watchId = null;
    this.intervalId = null;
    this.backgroundIntervalId = null;
    this.locationQueue = [];
    this.isTracking = false;
    this.lastLocation = null;
    this.isAppInForeground = true;
    this.appStateListener = null;
    this.locationSendCount = 0;
  }

  // ============================================
  // INITIALIZE - Auto-start on app launch
  // ============================================
  initialize = async () => {
    try {
      console.log('📍 [SILENT] ===== INITIALIZING =====');
      
      const token = await storage.get(STORAGE_KEYS.ACCESS_TOKEN);
      console.log('📍 [SILENT] Token:', token ? '✅ YES' : '❌ NO');
      
      if (!token) {
        console.log('📍 [SILENT] No token - waiting for login');
        this.waitForToken();
        return;
      }

      const hasPermission = await this.requestPermissions();
      console.log('📍 [SILENT] Permission:', hasPermission ? '✅ GRANTED' : '❌ DENIED');
      
      if (!hasPermission) {
        console.log('📍 [SILENT] No permission - will retry');
        setTimeout(() => this.initialize(), 5000);
        return;
      }

      console.log('📍 [SILENT] Starting tracking...');
      await this.startSilentTracking();
      this.setupAppStateListener();
      
      console.log('📍 [SILENT] ✅ Location tracking initialized successfully');
    } catch (error) {
      console.error('📍 [SILENT] Init error:', error);
    }
  };

  // ============================================
  // WAIT FOR TOKEN
  // ============================================
  waitForToken = async () => {
    let attempts = 0;
    const maxAttempts = 20;
    
    const checkToken = setInterval(async () => {
      attempts++;
      const token = await storage.get(STORAGE_KEYS.ACCESS_TOKEN);
      if (token) {
        clearInterval(checkToken);
        console.log('📍 [SILENT] Token found, starting tracking...');
        this.initialize();
      } else if (attempts >= maxAttempts) {
        clearInterval(checkToken);
        console.log('📍 [SILENT] Max attempts reached, will retry on app focus');
      }
    }, 5000);
  };

  // ============================================
  // REQUEST PERMISSIONS
  // ============================================
  requestPermissions = async () => {
    try {
      if (Platform.OS === 'android') {
        const permissions = [
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION,
        ];
        
        if (Platform.Version >= 29) {
          permissions.push(PermissionsAndroid.PERMISSIONS.ACCESS_BACKGROUND_LOCATION);
        }
        
        const results = await PermissionsAndroid.requestMultiple(permissions);
        
        const fineLocation = results[PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION];
        const coarseLocation = results[PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION];
        
        if (fineLocation === PermissionsAndroid.RESULTS.GRANTED ||
            coarseLocation === PermissionsAndroid.RESULTS.GRANTED) {
          console.log('📍 [SILENT] Location permission granted');
          return true;
        }
        
        console.log('📍 [SILENT] Location permission denied');
        return false;
      } else if (Platform.OS === 'ios') {
        return new Promise((resolve) => {
          Geolocation.requestAuthorization('always')
            .then((auth) => {
              const granted = auth === 'authorized' || auth === 'always' || auth === 'whenInUse';
              console.log(`📍 [SILENT] iOS auth status: ${auth}`);
              resolve(granted);
            })
            .catch(() => resolve(false));
        });
      }
      return false;
    } catch (error) {
      console.error('📍 [SILENT] Permission error:', error);
      return false;
    }
  };

  // ============================================
  // SETUP APP STATE LISTENER
  // ============================================
  setupAppStateListener = () => {
    if (this.appStateListener) {
      AppState.removeEventListener('change', this.appStateListener);
    }

    this.appStateListener = AppState.addEventListener('change', (nextAppState) => {
      this.isAppInForeground = nextAppState === 'active';
      console.log(`📍 [SILENT] App state: ${nextAppState}`);
    });
  };

  // ============================================
  // START SILENT TRACKING
  // ============================================
  startSilentTracking = async () => {
    if (this.isTracking) return;

    try {
      console.log('📍 [SILENT] Starting silent location tracking...');

      this.startWatching();
      this.startPeriodicSend();
      this.startBackgroundInterval();

      try {
        const pos = await this.getCurrentPosition();
        if (pos) {
          const { latitude, longitude, accuracy } = pos.coords;
          await this.queueLocation(latitude, longitude, accuracy);
          console.log(`📍 [SILENT] Initial location: ${latitude}, ${longitude}`);
        }
      } catch (e) {
        console.log('📍 [SILENT] Initial location not available yet');
      }

      this.isTracking = true;
      await storage.set('dms_is_tracking', true);
      await storage.set('dms_tracking_started_at', new Date().toISOString());

      console.log('📍 [SILENT] ✅ Silent tracking started successfully');
    } catch (error) {
      console.error('📍 [SILENT] Start tracking error:', error);
    }
  };

  // ============================================
  // WATCH LOCATION
  // ============================================
  startWatching = () => {
    if (this.watchId) {
      Geolocation.clearWatch(this.watchId);
      this.watchId = null;
    }

    console.log('📍 [SILENT] Starting continuous location watch...');

    this.watchId = Geolocation.watchPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        
        console.log(`📍 [SILENT] 📍 GOT LOCATION: ${latitude}, ${longitude}`);
        
        if (accuracy > MIN_ACCURACY) {
          console.log(`📍 [SILENT] Low accuracy: ${accuracy}m - still tracking`);
        }

        this.locationSendCount++;
        console.log(`📍 [SILENT] Sending location #${this.locationSendCount}`);

        this.queueLocation(latitude, longitude, accuracy);
      },
      (error) => {
        console.warn('📍 [SILENT] Watch error:', error);
      },
      {
        enableHighAccuracy: true,
        distanceFilter: MIN_DISTANCE,
        interval: 5000,
        fastestInterval: 5000,
        timeout: 30000,
      }
    );

    console.log('📍 [SILENT] Location watch started');
  };

  // ============================================
  // BACKGROUND INTERVAL
  // ============================================
  startBackgroundInterval = () => {
    if (this.backgroundIntervalId) {
      clearInterval(this.backgroundIntervalId);
      this.backgroundIntervalId = null;
    }

    console.log('📍 [SILENT] Starting background interval...');

    this.backgroundIntervalId = setInterval(async () => {
      try {
        const pos = await this.getCurrentPosition();
        if (pos) {
          const { latitude, longitude, accuracy } = pos.coords;
          console.log(`📍 [SILENT] Background location: ${latitude}, ${longitude}`);
          await this.queueLocation(latitude, longitude, accuracy);
        }
      } catch (error) {
        console.log('📍 [SILENT] Background location error:', error);
      }
    }, 15000);
  };

  // ============================================
  // GET CURRENT POSITION
  // ============================================
  getCurrentPosition = () => {
    console.log('📍 [SILENT] Getting GPS location from device...');
    return new Promise((resolve, reject) => {
      Geolocation.getCurrentPosition(
        (position) => {
          console.log('📍 [SILENT] ✅ GPS found!');
          console.log('📍 [SILENT] Lat:', position.coords.latitude);
          console.log('📍 [SILENT] Lng:', position.coords.longitude);
          console.log('📍 [SILENT] Accuracy:', position.coords.accuracy);
          resolve(position);
        },
        (error) => {
          console.log('📍 [SILENT] ❌ GPS error:', error.code, error.message);
          reject(error);
        },
        {
          enableHighAccuracy: true,
          timeout: 30000,
          maximumAge: 0,
          distanceFilter: 0,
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

    console.log(`📍 [SILENT] Queued: ${latitude}, ${longitude}`);

    this.locationQueue.push(location);
    this.lastLocation = location;

    await storage.set('dms_last_location', location);
    await this.sendQueuedLocations();
  };

  // ============================================
  // SEND TO SERVER
  // ============================================
  sendToServer = async (latitude, longitude, accuracy) => {
    try {
      const token = await storage.get(STORAGE_KEYS.ACCESS_TOKEN);
      console.log('📍 [SILENT] Token for send:', token ? '✅ YES' : '❌ NO');
      
      if (!token) {
        console.log('📍 [SILENT] ❌ No token!');
        throw new Error('No token');
      }

      const url = `${API_BASE_URL}/trader/location/update/`;
      
      console.log(`📍 [SILENT] 📤 Sending to: ${url}`);
      console.log(`📍 [SILENT] 📤 Data:`, { latitude, longitude, accuracy });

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
          silent: true,
        }),
      });

      const data = await response.json();
      console.log(`📍 [SILENT] ✅ Server response:`, data);
      return data;
    } catch (error) {
      console.warn('📍 [SILENT] ❌ Server error:', error);
      throw error;
    }
  };

  // ============================================
  // SEND QUEUED LOCATIONS
  // ============================================
  sendQueuedLocations = async () => {
    if (this.locationQueue.length === 0) return;

    const locations = [...this.locationQueue];
    this.locationQueue = [];

    const latest = locations[locations.length - 1];

    try {
      const response = await this.sendToServer(
        latest.latitude,
        latest.longitude,
        latest.accuracy
      );

      if (response && response.success) {
        console.log(`📍 [SILENT] ✅ Sent ${locations.length} locations`);
        await storage.remove('dms_cached_locations');
        await storage.set('dms_last_send_time', Date.now());
      } else {
        console.log('📍 [SILENT] ❌ Failed to send, caching locations...');
        await this.cacheLocations(locations);
      }
    } catch (error) {
      console.warn('📍 [SILENT] Send error:', error);
      await this.cacheLocations(locations);
    }
  };

  // ============================================
  // PERIODIC SEND
  // ============================================
  startPeriodicSend = () => {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }

    console.log(`📍 [SILENT] Starting periodic send (every ${SEND_INTERVAL/1000} seconds)`);

    this.intervalId = setInterval(async () => {
      if (this.locationQueue.length > 0) {
        await this.sendQueuedLocations();
      } else {
        try {
          const pos = await this.getCurrentPosition();
          if (pos) {
            const { latitude, longitude, accuracy } = pos.coords;
            await this.queueLocation(latitude, longitude, accuracy);
          }
        } catch (e) {
          console.log('📍 [SILENT] Could not get location for periodic send');
        }
      }
    }, SEND_INTERVAL);
  };

  // ============================================
  // CACHE LOCATIONS
  // ============================================
  cacheLocations = async (locations) => {
    try {
      const existing = await storage.get('dms_cached_locations');
      const cached = existing || [];
      const merged = [...cached, ...locations];
      const trimmed = merged.slice(-100);
      
      await storage.set('dms_cached_locations', trimmed);
    } catch (error) {
      console.error('📍 [SILENT] Cache error:', error);
    }
  };

  // ============================================
  // CALCULATE DISTANCE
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
      return await storage.get('dms_last_location');
    } catch {
      return null;
    }
  };

  // ============================================
  // GET TRACKING STATUS
  // ============================================
  getTrackingStatus = async () => {
    try {
      return await storage.get('dms_is_tracking') || false;
    } catch {
      return false;
    }
  };

  // ============================================
  // STOP TRACKING
  // ============================================
  stopTracking = async () => {
    try {
      console.log('📍 [SILENT] Stopping location tracking...');

      if (this.watchId) {
        Geolocation.clearWatch(this.watchId);
        this.watchId = null;
      }

      if (this.intervalId) {
        clearInterval(this.intervalId);
        this.intervalId = null;
      }

      if (this.backgroundIntervalId) {
        clearInterval(this.backgroundIntervalId);
        this.backgroundIntervalId = null;
      }

      this.isTracking = false;
      await storage.set('dms_is_tracking', false);
      
      console.log('📍 [SILENT] Location tracking stopped');
    } catch (error) {
      console.error('📍 [SILENT] Stop error:', error);
    }
  };
}

export default new LocationService();