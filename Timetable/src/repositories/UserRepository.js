/**
 * User Repository
 * Implements Repository Pattern for User data access
 * Single Responsibility: Handles all user-related database operations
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

class UserRepository extends BaseRepository {
  constructor() {
    super('users');
  }

  async create(userData) {
    try {
      const userRef = doc(collection(db, this.collectionName), userData.uid);
      const userDoc = {
        ...userData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        accountStatus: 'active'
      };
      
      await setDoc(userRef, userDoc);
      logger.info('User created:', userData.uid);
      
      return { id: userData.uid, ...userDoc };
    } catch (error) {
      logger.error('Error creating user:', error);
      throw new DatabaseError('Failed to create user');
    }
  }

  async findById(uid) {
    try {
      const userRef = doc(db, this.collectionName, uid);
      const userSnap = await getDoc(userRef);
      
      if (!userSnap.exists()) {
        throw new NotFoundError('User not found');
      }
      
      return { id: userSnap.id, ...userSnap.data() };
    } catch (error) {
      if (error instanceof NotFoundError) throw error;
      logger.error('Error finding user:', error);
      throw new DatabaseError('Failed to fetch user');
    }
  }

  async findByEmail(email) {
    try {
      const q = query(
        collection(db, this.collectionName), 
        where('email', '==', email.toLowerCase())
      );
      const querySnapshot = await getDocs(q);
      
      if (querySnapshot.empty) {
        return null;
      }
      
      const doc = querySnapshot.docs[0];
      return { id: doc.id, ...doc.data() };
    } catch (error) {
      logger.error('Error finding user by email:', error);
      throw new DatabaseError('Failed to fetch user');
    }
  }

  async findAll(filters = {}) {
    try {
      let q = collection(db, this.collectionName);
      
      if (filters.department) {
        q = query(q, where('department', '==', filters.department));
      }
      if (filters.year) {
        q = query(q, where('year', '==', filters.year));
      }
      
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      logger.error('Error fetching users:', error);
      throw new DatabaseError('Failed to fetch users');
    }
  }

  async update(uid, updates) {
    try {
      const userRef = doc(db, this.collectionName, uid);
      const updateData = {
        ...updates,
        updatedAt: serverTimestamp()
      };
      
      await updateDoc(userRef, updateData);
      logger.info('User updated:', uid);
      
      return await this.findById(uid);
    } catch (error) {
      logger.error('Error updating user:', error);
      throw new DatabaseError('Failed to update user');
    }
  }

  async delete(uid) {
    try {
      const userRef = doc(db, this.collectionName, uid);
      await deleteDoc(userRef);
      logger.info('User deleted:', uid);
    } catch (error) {
      logger.error('Error deleting user:', error);
      throw new DatabaseError('Failed to delete user');
    }
  }

  async updateLastLogin(uid) {
    try {
      const userRef = doc(db, this.collectionName, uid);
      await updateDoc(userRef, {
        lastLogin: serverTimestamp()
      });
    } catch (error) {
      logger.error('Error updating last login:', error);
      // Don't throw - this is not critical
    }
  }
}

export default new UserRepository();
