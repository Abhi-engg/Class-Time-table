/**
 * Base Repository Interface
 * Implements Interface Segregation and Dependency Inversion Principles
 * All data access goes through repositories
 */

export class BaseRepository {
  constructor(collectionName) {
    if (this.constructor === BaseRepository) {
      throw new Error('BaseRepository is an abstract class and cannot be instantiated');
    }
    this.collectionName = collectionName;
  }

  // Abstract methods - must be implemented by child classes
  async create(data) {
    throw new Error('create() must be implemented');
  }

  async findById(id) {
    throw new Error('findById() must be implemented');
  }

  async findAll(filters = {}) {
    throw new Error('findAll() must be implemented');
  }

  async update(id, data) {
    throw new Error('update() must be implemented');
  }

  async delete(id) {
    throw new Error('delete() must be implemented');
  }
}
