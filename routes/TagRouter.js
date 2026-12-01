const express = require('express');

class TagRouter {
  constructor(tagController) {
    this.router = express.Router();
    this.tagController = tagController;

    this.configureRoutes();
  }

  configureRoutes() {
    this.router.get('/tags/:name', this.tagController.getTagArticles);
  }

  getRouter() {
    return this.router;
  }
}

module.exports = TagRouter;