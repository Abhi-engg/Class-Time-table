/**
 * Schedule Service
 * Implements Single Responsibility Principle
 * Business logic for schedule operations
 */
import scheduleRepository from '../repositories/ScheduleRepository';
import { scheduleValidator } from '../utils/validation/validators';
import logger from '../utils/logger/Logger';

class ScheduleService {
  /**
   * Create new schedule entry
   * @param {Object} scheduleData - Schedule data
   * @returns {Promise<Object>} - Created schedule
   */
  async createSchedule(scheduleData) {
    try {
      scheduleValidator.validate(scheduleData);
      
      const schedule = await scheduleRepository.create(scheduleData);
      logger.info('Schedule created:', schedule.id);
      
      return schedule;
    } catch (error) {
      logger.error('Error creating schedule:', error);
      throw error;
    }
  }

  /**
   * Get schedule for specific day
   * @param {string} userId - User ID
   * @param {string} dayOfWeek - Day of week (monday, tuesday, etc.)
   * @returns {Promise<Array>} - Array of schedule items
   */
  async getScheduleForDay(userId, dayOfWeek) {
    try {
      const schedules = await scheduleRepository.findByUserAndDay(userId, dayOfWeek);
      return this.sortSchedulesByTime(schedules);
    } catch (error) {
      logger.error('Error fetching schedule for day:', error);
      throw error;
    }
  }

  /**
   * Get schedule by class information
   * @param {Object} classInfo - Class information (department, year, className)
   * @param {string} dayOfWeek - Day of week
   * @returns {Promise<Array>} - Array of schedule items
   */
  async getScheduleByClass(classInfo, dayOfWeek) {
    try {
      const { department, year, className } = classInfo;
      const schedules = await scheduleRepository.findByClassAndDay(
        department, 
        year, 
        className, 
        dayOfWeek
      );
      return this.sortSchedulesByTime(schedules);
    } catch (error) {
      logger.error('Error fetching schedule by class:', error);
      throw error;
    }
  }

  /**
   * Get weekly schedule for user
   * @param {string} userId - User ID
   * @returns {Promise<Object>} - Weekly schedule grouped by day
   */
  async getWeeklySchedule(userId) {
    try {
      const schedules = await scheduleRepository.findAll({ userId });
      
      // Group by day of week
      const weeklySchedule = {
        monday: [],
        tuesday: [],
        wednesday: [],
        thursday: [],
        friday: [],
        saturday: [],
        sunday: []
      };
      
      schedules.forEach(schedule => {
        if (weeklySchedule[schedule.dayOfWeek]) {
          weeklySchedule[schedule.dayOfWeek].push(schedule);
        }
      });
      
      // Sort each day's schedule
      Object.keys(weeklySchedule).forEach(day => {
        weeklySchedule[day] = this.sortSchedulesByTime(weeklySchedule[day]);
      });
      
      return weeklySchedule;
    } catch (error) {
      logger.error('Error fetching weekly schedule:', error);
      throw error;
    }
  }

  /**
   * Update schedule entry
   * @param {string} scheduleId - Schedule ID
   * @param {Object} updates - Update data
   * @returns {Promise<Object>} - Updated schedule
   */
  async updateSchedule(scheduleId, updates) {
    try {
      const schedule = await scheduleRepository.update(scheduleId, updates);
      logger.info('Schedule updated:', scheduleId);
      return schedule;
    } catch (error) {
      logger.error('Error updating schedule:', error);
      throw error;
    }
  }

  /**
   * Delete schedule entry
   * @param {string} scheduleId - Schedule ID
   * @returns {Promise<void>}
   */
  async deleteSchedule(scheduleId) {
    try {
      await scheduleRepository.delete(scheduleId);
      logger.info('Schedule deleted:', scheduleId);
    } catch (error) {
      logger.error('Error deleting schedule:', error);
      throw error;
    }
  }

  /**
   * Bulk create schedules
   * @param {Array} schedules - Array of schedule data
   * @returns {Promise<Array>} - Created schedules
   */
  async bulkCreateSchedules(schedules) {
    try {
      // Validate all schedules
      schedules.forEach(schedule => scheduleValidator.validate(schedule));
      
      const created = await scheduleRepository.bulkCreate(schedules);
      logger.info('Bulk created schedules:', created.length);
      return created;
    } catch (error) {
      logger.error('Error bulk creating schedules:', error);
      throw error;
    }
  }

  /**
   * Get next class for user
   * @param {string} userId - User ID
   * @param {string} dayOfWeek - Day of week
   * @returns {Promise<Object|null>} - Next class or null
   */
  async getNextClass(userId, dayOfWeek) {
    try {
      const schedules = await this.getScheduleForDay(userId, dayOfWeek);
      const now = new Date();
      const currentTime = now.getHours() * 60 + now.getMinutes();
      
      const nextClass = schedules.find(classItem => {
        const classTime = this.parseTimeToMinutes(classItem.time);
        return classTime > currentTime && classItem.type !== 'break';
      });
      
      return nextClass || null;
    } catch (error) {
      logger.error('Error getting next class:', error);
      throw error;
    }
  }

  /**
   * Helper: Sort schedules by time
   * @private
   */
  sortSchedulesByTime(schedules) {
    return schedules.sort((a, b) => {
      const timeA = this.parseTimeToMinutes(a.time);
      const timeB = this.parseTimeToMinutes(b.time);
      return timeA - timeB;
    });
  }

  /**
   * Helper: Parse time string to minutes
   * @private
   */
  parseTimeToMinutes(timeStr) {
    const [time, period] = timeStr.split(' ');
    const [hours, minutes] = time.split(':');
    let totalMinutes = parseInt(hours) * 60 + parseInt(minutes);
    
    if (period === 'PM' && parseInt(hours) !== 12) {
      totalMinutes += 12 * 60;
    }
    if (period === 'AM' && parseInt(hours) === 12) {
      totalMinutes = parseInt(minutes);
    }
    
    return totalMinutes;
  }
}

export default new ScheduleService();
