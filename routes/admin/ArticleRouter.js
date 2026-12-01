const express = require('express');

class ArticleAdminRouter {
  constructor(articleAdminController) {
    this.router = express.Router();
    this.articleAdminController = articleAdminController;

    this.configureRoutes();
  }

  configureRoutes() {
    this.router.post('/article/create', this.articleAdminController.createArticle);
    this.router.get('/article/edit/:id', this.articleAdminController.getEditArticle);
    this.router.post('/article/edit/:id', this.articleAdminController.updateArticle);
    this.router.post('/article/delete/:id', this.articleAdminController.deleteArticle);
  }

  getRouter() {
    return this.router;
  }
}

module.exports = ArticleAdminRouter;