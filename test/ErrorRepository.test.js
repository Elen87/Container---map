import ErrorRepository from '../src/js/ErrorRepository';

describe('ErrorRepository', () => {
  let errorRepo;

  beforeEach(() => {
    errorRepo = new ErrorRepository();
  });

  describe('constructor and initialization', () => {
    test('should initialize with default errors', () => {
      expect(errorRepo.hasError(400)).toBe(true);
      expect(errorRepo.hasError(401)).toBe(true);
      expect(errorRepo.hasError(403)).toBe(true);
      expect(errorRepo.hasError(404)).toBe(true);
      expect(errorRepo.hasError(500)).toBe(true);
      expect(errorRepo.hasError(502)).toBe(true);
      expect(errorRepo.hasError(503)).toBe(true);
    });

    test('should have correct number of default errors', () => {
      expect(errorRepo.getAllErrors().size).toBe(7);
    });
  });

  describe('translate method', () => {
    test('should return correct description for existing error code', () => {
      expect(errorRepo.translate(400)).toBe('Bad Request - сервер не может обработать запрос из-за синтаксической ошибки');
      expect(errorRepo.translate(404)).toBe('Not Found - запрашиваемый ресурс не найден');
      expect(errorRepo.translate(500)).toBe('Internal Server Error - внутренняя ошибка сервера');
    });

    test('should return "Unknown error" for non-existent error code', () => {
      expect(errorRepo.translate(999)).toBe('Unknown error');
      expect(errorRepo.translate(0)).toBe('Unknown error');
      expect(errorRepo.translate(-1)).toBe('Unknown error');
    });

    test('should return correct description after adding new error', () => {
      errorRepo.addError(1001, 'Custom error message');
      expect(errorRepo.translate(1001)).toBe('Custom error message');
    });
  });

  describe('addError method', () => {
    test('should add new error successfully', () => {
      errorRepo.addError(1001, 'New error description');
      expect(errorRepo.hasError(1001)).toBe(true);
      expect(errorRepo.translate(1001)).toBe('New error description');
    });

    test('should overwrite existing error', () => {
      errorRepo.addError(404, 'Overwritten description');
      expect(errorRepo.translate(404)).toBe('Overwritten description');
    });

    test('should throw error when code is not a number', () => {
      expect(() => errorRepo.addError('400', 'description')).toThrow('Code must be a number and description must be a string');
      expect(() => errorRepo.addError(null, 'description')).toThrow('Code must be a number and description must be a string');
      expect(() => errorRepo.addError(undefined, 'description')).toThrow('Code must be a number and description must be a string');
      expect(() => errorRepo.addError({}, 'description')).toThrow('Code must be a number and description must be a string');
    });

    test('should throw error when description is not a string', () => {
      expect(() => errorRepo.addError(1001, 123)).toThrow('Code must be a number and description must be a string');
      expect(() => errorRepo.addError(1001, null)).toThrow('Code must be a number and description must be a string');
      expect(() => errorRepo.addError(1001, undefined)).toThrow('Code must be a number and description must be a string');
      expect(() => errorRepo.addError(1001, {})).toThrow('Code must be a number and description must be a string');
    });

    test('should return this for chaining', () => {
      const result = errorRepo.addError(1001, 'test');
      expect(result).toBe(errorRepo);
    });
  });

  describe('removeError method', () => {
    test('should remove existing error', () => {
      errorRepo.removeError(404);
      expect(errorRepo.hasError(404)).toBe(false);
      expect(errorRepo.translate(404)).toBe('Unknown error');
    });

    test('should throw error when removing non-existent error', () => {
      expect(() => errorRepo.removeError(999)).toThrow('Error with code 999 not found');
      expect(() => errorRepo.removeError(0)).toThrow('Error with code 0 not found');
    });

    test('should return this for chaining', () => {
      const result = errorRepo.removeError(404);
      expect(result).toBe(errorRepo);
    });
  });

  describe('hasError method', () => {
    test('should return true for existing error', () => {
      expect(errorRepo.hasError(400)).toBe(true);
      expect(errorRepo.hasError(404)).toBe(true);
    });

    test('should return false for non-existing error', () => {
      expect(errorRepo.hasError(999)).toBe(false);
      expect(errorRepo.hasError(0)).toBe(false);
    });

    test('should return false after error removal', () => {
      errorRepo.removeError(400);
      expect(errorRepo.hasError(400)).toBe(false);
    });

    test('should return true after error addition', () => {
      errorRepo.addError(1001, 'test');
      expect(errorRepo.hasError(1001)).toBe(true);
    });
  });

  describe('getAllErrors method', () => {
    test('should return a copy of all errors', () => {
      const errors = errorRepo.getAllErrors();
      expect(errors).toBeInstanceOf(Map);
      expect(errors.size).toBe(7);
      expect(errors.get(404)).toBe('Not Found - запрашиваемый ресурс не найден');
    });

    test('should return a new Map instance, not reference to original', () => {
      const errors1 = errorRepo.getAllErrors();
      const errors2 = errorRepo.getAllErrors();
      expect(errors1).not.toBe(errors2);
    });

    test('should reflect changes after adding error', () => {
      errorRepo.addError(1001, 'test');
      const errors = errorRepo.getAllErrors();
      expect(errors.has(1001)).toBe(true);
    });

    test('should reflect changes after removing error', () => {
      errorRepo.removeError(404);
      const errors = errorRepo.getAllErrors();
      expect(errors.has(404)).toBe(false);
    });
  });

  describe('clear method', () => {
    test('should reset to default errors', () => {
      errorRepo.addError(1001, 'test');
      errorRepo.removeError(404);
      expect(errorRepo.hasError(1001)).toBe(true);
      expect(errorRepo.hasError(404)).toBe(false);

      errorRepo.clear();
      expect(errorRepo.hasError(1001)).toBe(false);
      expect(errorRepo.hasError(404)).toBe(true);
      expect(errorRepo.getAllErrors().size).toBe(7);
    });

    test('should return this for chaining', () => {
      const result = errorRepo.clear();
      expect(result).toBe(errorRepo);
    });
  });

  describe('integration tests', () => {
    test('should handle multiple operations in sequence', () => {
      errorRepo.addError(1001, 'Error 1')
        .addError(1002, 'Error 2')
        .removeError(400);

      expect(errorRepo.translate(1001)).toBe('Error 1');
      expect(errorRepo.translate(1002)).toBe('Error 2');
      expect(errorRepo.translate(400)).toBe('Unknown error');
      expect(errorRepo.hasError(401)).toBe(true);
    });

    test('should maintain correct state after clear and add', () => {
      errorRepo.clear();
      expect(errorRepo.getAllErrors().size).toBe(7);

      errorRepo.addError(2000, 'New error');
      expect(errorRepo.translate(2000)).toBe('New error');
      expect(errorRepo.translate(404)).toBe('Not Found - запрашиваемый ресурс не найден');
    });
  });
});
