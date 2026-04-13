export default class ErrorRepository {
  constructor() {
    this.errors = new Map();
    this.initializeErrors();
  }

  initializeErrors() {
    this.errors.set(400, 'Bad Request - сервер не может обработать запрос из-за синтаксической ошибки');
    this.errors.set(401, 'Unauthorized - необходимо выполнить вход в систему');
    this.errors.set(403, 'Forbidden - доступ к запрашиваемому ресурсу запрещен');
    this.errors.set(404, 'Not Found - запрашиваемый ресурс не найден');
    this.errors.set(500, 'Internal Server Error - внутренняя ошибка сервера');
    this.errors.set(502, 'Bad Gateway - сервер получил недопустимый ответ от вышестоящего сервера');
    this.errors.set(503, 'Service Unavailable - сервер временно не может обрабатывать запросы');
  }

  translate(code) {
    if (this.errors.has(code)) {
      return this.errors.get(code);
    }
    return 'Unknown error';
  }

  addError(code, description) {
    if (typeof code !== 'number' || typeof description !== 'string') {
      throw new Error('Code must be a number and description must be a string');
    }
    this.errors.set(code, description);
    return this;
  }

  removeError(code) {
    if (!this.errors.has(code)) {
      throw new Error(`Error with code ${code} not found`);
    }
    this.errors.delete(code);
    return this;
  }

  hasError(code) {
    return this.errors.has(code);
  }

  getAllErrors() {
    return new Map(this.errors);
  }

  clear() {
    this.errors.clear();
    this.initializeErrors();
    return this;
  }
}
