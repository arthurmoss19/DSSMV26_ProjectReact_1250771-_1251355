export default class InvalidDataException extends Error {
  constructor(message) {
    super(message);
    this.name = 'InvalidDataException';
  }

  what() {
    return this.message;
  }
}
