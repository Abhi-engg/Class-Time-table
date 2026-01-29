/**
 * Schedule Repository
 * Implements Repository Pattern for Schedule data access
 * Single Responsibility: Handles all schedule-related database operations
 */
import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where,
  serverTimestamp 
} from 'firebase/firestore';
import { db } from '../config/firebase.config';
import { BaseRepository } from './BaseRepository';
import { DatabaseError, NotFoundError } from '../utils/errors/AppError';
import logger from '../utils/logger/Logger';

class ScheduleRepository extends BaseRepository {
  constructor() {
    super('schedules');
  }

  async create(scheduleData) {
    try {
      const scheduleRef = doc(collection(db, this.collectionName));
      const scheduleDoc = {
        ...scheduleData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };
      
      await setDoc(scheduleRef, scheduleDoc);
      logger.info('Schedule created:', scheduleRef.id);
      
      return { id: scheduleRef.id, ...scheduleDoc };
    } catch (error) {
      logger.error('Error creating schedule:', error);
      throw new DatabaseError('Failed to create schedule');
    }
  }

  async findById(scheduleId) {
    try {
      const scheduleRef = doc(db, this.collectionName, scheduleId);
      const scheduleSnap = await getDoc(scheduleRef);
      
      if (!scheduleSnap.exists()) {
        throw new NotFoundError('Schedule not found');
      }
      
      return { id: scheduleSnap.id, ...scheduleSnap.data() };
    } catch (error) {
      if (error instanceof NotFoundError) throw error;
      logger.error('Error finding schedule:', error);
      throw new DatabaseError('Failed to fetch schedule');
    }
  }

  async findAll(filters = {}) {
    try {
      let q = collection(db, this.collectionName);
      
      if (filters.userId) {
        q = query(q, where('userId', '==', filters.userId));
      }
      if (filters.dayOfWeek) {
        q = query(q, where('dayOfWeek', '==', filters.dayOfWeek));
      }
      if (filters.department) {
        q = query(q, where('department', '==', filters.department));
      }
      if (filters.year) {
        q = query(q, where('year', '==', filters.year));
      }
      if (filters.className) {
        q = query(q, where('className', '==', filters.className));
      }
      
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      logger.error('Error fetching schedules:', error);
      throw new DatabaseError('Failed to fetch schedules');
    }
  }

  async findByUserAndDay(userId, dayOfWeek) {
    try {
      const q = query(
        collection(db, this.collectionName),
        where('userId', '==', userId),
        where('dayOfWeek', '==', dayOfWeek)
      );
      
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      logger.error('Error fetching schedule by user and day:', error);
      throw new DatabaseError('Failed to fetch schedule');
    }
  }

  async findByClassAndDay(department, year, className, dayOfWeek) {
    try {
      const q = query(
        collection(db, this.collectionName),
        where('department', '==', department),
        where('year', '==', year),
        where('className', '==', className),
        where('dayOfWeek', '==', dayOfWeek)
      );
      
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      logger.error('Error fetching schedule by class and day:', error);
      throw new DatabaseError('Failed to fetch schedule');
    }
  }

  async update(scheduleId, updates) {
    try {
      const scheduleRef = doc(db, this.collectionName, scheduleId);
      const updateData = {
        ...updates,
        updatedAt: serverTimestamp()
      };
      
      await updateDoc(scheduleRef, updateData);
      logger.info('Schedule updated:', scheduleId);
      
      return await this.findById(scheduleId);
    } catch (error) {
      logger.error('Error updating schedule:', error);
      throw new DatabaseError('Failed to update schedule');
    }
  }

  async delete(scheduleId) {
    try {
      const scheduleRef = doc(db, this.collectionName, scheduleId);
      await deleteDoc(scheduleRef);
      logger.info('Schedule deleted:', scheduleId);
    } catch (error) {
      logger.error('Error deleting schedule:', error);
      throw new DatabaseError('Failed to delete schedule');
    }
  }

  async bulkCreate(schedules) {
    try {
      const promises = schedules.map(schedule => this.create(schedule));
      return await Promise.all(promises);
    } catch (error) {
      logger.error('Error bulk creating schedules:', error);
      throw new DatabaseError('Failed to create schedules');
    }
  }
}

export default new ScheduleRepository();
