const express = require('express');

class ArticleAdminRouter {
  constructor(articleAdminController) {
    this.router = express.Router();
    this.articleAdminController = articleAdminController;

    this.configureRoutes();
  }

  configureRoutes() {
    this.router.post('/article/create', this.articleAdminController.createArticle);
  }

  getRouter() {
    return this.router;
  }
}

module.exports = ArticleAdminRouter;