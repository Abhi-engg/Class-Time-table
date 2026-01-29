/**
 * Custom Hook: useSchedule
 * Single Responsibility: Manage schedule data and operations
 */
import { useState, useEffect, useCallback } from 'react';
import scheduleService from '../services/ScheduleService';
import { useAuth } from './useAuth';
import { handleError } from '../utils/errors/errorHandler';
import logger from '../utils/logger/Logger';

export const useSchedule = (dayOfWeek = null) => {
  const { currentUser } = useAuth();
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [nextClass, setNextClass] = useState(null);

  // Fetch schedules based on current user and day
  const fetchSchedules = useCallback(async () => {
    if (!currentUser) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      let data;
      if (dayOfWeek) {
        // Get schedule for specific day
        data = await scheduleService.getScheduleByClass(
          {
            department: currentUser.department,
            year: currentUser.year,
            className: currentUser.className
          },
          dayOfWeek
        );
      } else {
        // Get weekly schedule
        const weeklyData = await scheduleService.getWeeklySchedule(currentUser.uid);
        data = weeklyData;
      }
      
      setSchedules(data);
    } catch (err) {
      const errorInfo = handleError(err);
      setError(errorInfo.message);
      logger.error('Error fetching schedules:', err);
    } finally {
      setLoading(false);
    }
  }, [currentUser, dayOfWeek]);

  // Get next class
  const fetchNextClass = useCallback(async () => {
    if (!currentUser || !dayOfWeek) return;

    try {
      const next = await scheduleService.getNextClass(currentUser.uid, dayOfWeek);
      setNextClass(next);
    } catch (err) {
      logger.error('Error fetching next class:', err);
    }
  }, [currentUser, dayOfWeek]);

  // Create schedule
  const createSchedule = async (scheduleData) => {
    try {
      setError(null);
      const newSchedule = await scheduleService.createSchedule({
        ...scheduleData,
        userId: currentUser.uid,
        department: currentUser.department,
        year: currentUser.year,
        className: currentUser.className
      });
      
      // Refresh schedules
      await fetchSchedules();
      return newSchedule;
    } catch (err) {
      const errorInfo = handleError(err);
      setError(errorInfo.message);
      throw err;
    }
  };

  // Update schedule
  const updateSchedule = async (scheduleId, updates) => {
    try {
      setError(null);
      await scheduleService.updateSchedule(scheduleId, updates);
      await fetchSchedules();
    } catch (err) {
      const errorInfo = handleError(err);
      setError(errorInfo.message);
      throw err;
    }
  };

  // Delete schedule
  const deleteSchedule = async (scheduleId) => {
    try {
      setError(null);
      await scheduleService.deleteSchedule(scheduleId);
      await fetchSchedules();
    } catch (err) {
      const errorInfo = handleError(err);
      setError(errorInfo.message);
      throw err;
    }
  };

  useEffect(() => {
    fetchSchedules();
  }, [fetchSchedules]);

  useEffect(() => {
    fetchNextClass();
    // Update next class every minute
    const interval = setInterval(fetchNextClass, 60000);
    return () => clearInterval(interval);
  }, [fetchNextClass]);

  return {
    schedules,
    loading,
    error,
    nextClass,
    createSchedule,
    updateSchedule,
    deleteSchedule,
    refetch: fetchSchedules
  };
};
