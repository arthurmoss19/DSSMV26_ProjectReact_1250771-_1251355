export default class DuplicatedDataException extends Error {
  constructor(message) {
    super(message);
    this.name = 'DuplicatedDataException';
  }

  what() {
    return this.message;
  }
}
