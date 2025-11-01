/**
 * Data Storage Utility for Battle of Bytes Auction Website
 * Handles localStorage operations with error handling and data migration
 */

class DataStorage {
  constructor() {
    this.prefix = 'battleOfBytes_';
    this.version = '1.0.0';
    this.maxStorageSize = 5 * 1024 * 1024; // 5MB limit
    
    // Initialize storage and perform migration if needed
    this.initialize();
  }

  /**
   * Initialize storage system
   */
  initialize() {
    try {
      // Check if localStorage is available
      if (!this.isLocalStorageAvailable()) {
        console.warn('localStorage is not available, using memory storage');
        this.memoryStorage = new Map();
        return;
      }

      // Check version and migrate if needed
      const currentVersion = this.get('version');
      if (!currentVersion || currentVersion !== this.version) {
        this.migrate(currentVersion, this.version);
        this.set('version', this.version);
      }

      // Clean up expired data
      this.cleanup();
    } catch (error) {
      console.error('Failed to initialize data storage:', error);
    }
  }

  /**
   * Check if localStorage is available
   */
  isLocalStorageAvailable() {
    try {
      const test = '__localStorage_test__';
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true;
    } catch (error) {
      return false;
    }
  }

  /**
   * Get data from storage
   */
  get(key, defaultValue = null) {
    try {
      const fullKey = this.prefix + key;
      
      if (this.memoryStorage) {
        const data = this.memoryStorage.get(fullKey);
        return data ? JSON.parse(data) : defaultValue;
      }

      const item = localStorage.getItem(fullKey);
      if (!item) {
        return defaultValue;
      }

      const parsed = JSON.parse(item);
      
      // Check if item has expired
      if (parsed.expires && Date.now() > parsed.expires) {
        this.remove(key);
        return defaultValue;
      }

      return parsed.data;
    } catch (error) {
      console.error(`Failed to get data for key "${key}":`, error);
      return defaultValue;
    }
  }

  /**
   * Set data in storage
   */
  set(key, data, expirationHours = null) {
    try {
      const fullKey = this.prefix + key;
      const item = {
        data,
        timestamp: Date.now(),
        expires: expirationHours ? Date.now() + (expirationHours * 60 * 60 * 1000) : null
      };

      const serialized = JSON.stringify(item);
      
      // Check storage size limit
      if (this.getStorageSize() + serialized.length > this.maxStorageSize) {
        this.freeUpSpace();
      }

      if (this.memoryStorage) {
        this.memoryStorage.set(fullKey, serialized);
      } else {
        localStorage.setItem(fullKey, serialized);
      }

      return true;
    } catch (error) {
      console.error(`Failed to set data for key "${key}":`, error);
      
      // Try to free up space and retry once
      if (error.name === 'QuotaExceededError') {
        this.freeUpSpace();
        try {
          const serialized = JSON.stringify({ data, timestamp: Date.now() });
          if (this.memoryStorage) {
            this.memoryStorage.set(fullKey, serialized);
          } else {
            localStorage.setItem(fullKey, serialized);
          }
          return true;
        } catch (retryError) {
          console.error('Failed to set data after cleanup:', retryError);
        }
      }
      
      return false;
    }
  }

  /**
   * Remove data from storage
   */
  remove(key) {
    try {
      const fullKey = this.prefix + key;
      
      if (this.memoryStorage) {
        this.memoryStorage.delete(fullKey);
      } else {
        localStorage.removeItem(fullKey);
      }
      
      return true;
    } catch (error) {
      console.error(`Failed to remove data for key "${key}":`, error);
      return false;
    }
  }

  /**
   * Clear all app data
   */
  clear() {
    try {
      if (this.memoryStorage) {
        this.memoryStorage.clear();
      } else {
        const keys = Object.keys(localStorage);
        keys.forEach(key => {
          if (key.startsWith(this.prefix)) {
            localStorage.removeItem(key);
          }
        });
      }
      
      return true;
    } catch (error) {
      console.error('Failed to clear storage:', error);
      return false;
    }
  }

  /**
   * Get all keys with the app prefix
   */
  getKeys() {
    try {
      if (this.memoryStorage) {
        return Array.from(this.memoryStorage.keys())
          .filter(key => key.startsWith(this.prefix))
          .map(key => key.replace(this.prefix, ''));
      }

      return Object.keys(localStorage)
        .filter(key => key.startsWith(this.prefix))
        .map(key => key.replace(this.prefix, ''));
    } catch (error) {
      console.error('Failed to get keys:', error);
      return [];
    }
  }

  /**
   * Get current storage size
   */
  getStorageSize() {
    try {
      if (this.memoryStorage) {
        let size = 0;
        this.memoryStorage.forEach(value => {
          size += value.length;
        });
        return size;
      }

      let size = 0;
      Object.keys(localStorage).forEach(key => {
        if (key.startsWith(this.prefix)) {
          size += localStorage.getItem(key).length;
        }
      });
      return size;
    } catch (error) {
      console.error('Failed to calculate storage size:', error);
      return 0;
    }
  }

  /**
   * Free up storage space by removing old items
   */
  freeUpSpace() {
    try {
      const keys = this.getKeys();
      const items = keys.map(key => ({
        key,
        data: this.get(key),
        timestamp: this.getTimestamp(key)
      })).filter(item => item.timestamp);

      // Sort by timestamp (oldest first)
      items.sort((a, b) => a.timestamp - b.timestamp);

      // Remove oldest 25% of items
      const itemsToRemove = Math.ceil(items.length * 0.25);
      for (let i = 0; i < itemsToRemove; i++) {
        this.remove(items[i].key);
      }

      console.log(`Freed up space by removing ${itemsToRemove} old items`);
    } catch (error) {
      console.error('Failed to free up storage space:', error);
    }
  }

  /**
   * Get timestamp for a stored item
   */
  getTimestamp(key) {
    try {
      const fullKey = this.prefix + key;
      const item = this.memoryStorage ? 
        this.memoryStorage.get(fullKey) : 
        localStorage.getItem(fullKey);
      
      if (item) {
        const parsed = JSON.parse(item);
        return parsed.timestamp;
      }
    } catch (error) {
      console.error(`Failed to get timestamp for key "${key}":`, error);
    }
    return null;
  }

  /**
   * Clean up expired items
   */
  cleanup() {
    try {
      const keys = this.getKeys();
      const now = Date.now();
      let cleanedCount = 0;

      keys.forEach(key => {
        try {
          const fullKey = this.prefix + key;
          const item = this.memoryStorage ? 
            this.memoryStorage.get(fullKey) : 
            localStorage.getItem(fullKey);
          
          if (item) {
            const parsed = JSON.parse(item);
            if (parsed.expires && now > parsed.expires) {
              this.remove(key);
              cleanedCount++;
            }
          }
        } catch (error) {
          // Remove corrupted items
          this.remove(key);
          cleanedCount++;
        }
      });

      if (cleanedCount > 0) {
        console.log(`Cleaned up ${cleanedCount} expired/corrupted items`);
      }
    } catch (error) {
      console.error('Failed to cleanup storage:', error);
    }
  }

  /**
   * Migrate data between versions
   */
  migrate(fromVersion, toVersion) {
    try {
      console.log(`Migrating data from version ${fromVersion} to ${toVersion}`);
      
      // Add migration logic here as needed
      // For now, we'll just log the migration
      
      if (!fromVersion) {
        console.log('First time initialization, no migration needed');
        return;
      }

      // Example migration logic:
      // if (fromVersion === '0.9.0' && toVersion === '1.0.0') {
      //   // Migrate specific data structures
      // }

      console.log('Migration completed successfully');
    } catch (error) {
      console.error('Failed to migrate data:', error);
    }
  }

  /**
   * Export all data for backup
   */
  exportData() {
    try {
      const keys = this.getKeys();
      const data = {};
      
      keys.forEach(key => {
        data[key] = this.get(key);
      });

      return {
        version: this.version,
        timestamp: Date.now(),
        data
      };
    } catch (error) {
      console.error('Failed to export data:', error);
      return null;
    }
  }

  /**
   * Import data from backup
   */
  importData(backup) {
    try {
      if (!backup || !backup.data) {
        throw new Error('Invalid backup data');
      }

      // Clear existing data
      this.clear();

      // Import data
      Object.keys(backup.data).forEach(key => {
        this.set(key, backup.data[key]);
      });

      console.log('Data imported successfully');
      return true;
    } catch (error) {
      console.error('Failed to import data:', error);
      return false;
    }
  }

  /**
   * Get storage statistics
   */
  getStats() {
    return {
      version: this.version,
      totalKeys: this.getKeys().length,
      storageSize: this.getStorageSize(),
      maxStorageSize: this.maxStorageSize,
      usagePercentage: ((this.getStorageSize() / this.maxStorageSize) * 100).toFixed(2),
      isMemoryStorage: !!this.memoryStorage
    };
  }
}

// Specific storage managers for different data types
class AuctionDataStorage extends DataStorage {
  constructor() {
    super();
    this.prefix = 'battleOfBytes_auction_';
  }

  saveBidHistory(playerId, bidHistory) {
    return this.set(`bidHistory_${playerId}`, bidHistory, 72); // Expire after 72 hours
  }

  getBidHistory(playerId) {
    return this.get(`bidHistory_${playerId}`, []);
  }

  saveUserBids(userId, bids) {
    return this.set(`userBids_${userId}`, bids, 168); // Expire after 1 week
  }

  getUserBids(userId) {
    return this.get(`userBids_${userId}`, []);
  }

  saveAuctionState(playerId, state) {
    return this.set(`auctionState_${playerId}`, state, 72);
  }

  getAuctionState(playerId) {
    return this.get(`auctionState_${playerId}`, null);
  }
}

class PollDataStorage extends DataStorage {
  constructor() {
    super();
    this.prefix = 'battleOfBytes_poll_';
  }

  saveUserVotes(userId, votes) {
    return this.set(`userVotes_${userId}`, votes, 24); // Expire after 24 hours
  }

  getUserVotes(userId) {
    return this.get(`userVotes_${userId}`, {});
  }

  savePollResults(pollId, results) {
    return this.set(`pollResults_${pollId}`, results, 24);
  }

  getPollResults(pollId) {
    return this.get(`pollResults_${pollId}`, null);
  }

  saveVoteHistory(pollId, history) {
    return this.set(`voteHistory_${pollId}`, history, 168); // Keep for 1 week
  }

  getVoteHistory(pollId) {
    return this.get(`voteHistory_${pollId}`, []);
  }
}

class UserPreferencesStorage extends DataStorage {
  constructor() {
    super();
    this.prefix = 'battleOfBytes_prefs_';
  }

  saveTheme(theme) {
    return this.set('theme', theme);
  }

  getTheme() {
    return this.get('theme', 'light');
  }

  saveLanguage(language) {
    return this.set('language', language);
  }

  getLanguage() {
    return this.get('language', 'en');
  }

  saveNotificationSettings(settings) {
    return this.set('notifications', settings);
  }

  getNotificationSettings() {
    return this.get('notifications', {
      bidUpdates: true,
      pollUpdates: true,
      auctionEnd: true
    });
  }
}

// Create singleton instances
const dataStorage = new DataStorage();
const auctionStorage = new AuctionDataStorage();
const pollStorage = new PollDataStorage();
const preferencesStorage = new UserPreferencesStorage();

export default dataStorage;
export {
    AuctionDataStorage, DataStorage, PollDataStorage,
    UserPreferencesStorage,
    auctionStorage,
    pollStorage,
    preferencesStorage
};
