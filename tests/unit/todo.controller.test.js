const TodoController = require('../../controllers/todo.controller');

describe('TodoController', () => {
  it('should be defined', () => {
    expect(typeof TodoController.createTodo).toBe('function');
  });
});