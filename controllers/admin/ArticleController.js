const ArticleController = require('../ArticleController');

class ArticleAdminController extends ArticleController {
  createArticle = async (req, res, next) => {
    try {
      const { name, slug, image, body, author_id, tags } = req.body || {};
      const article = await this.articleService.createArticle({
        name, slug, image, body, author_id, tags
      });
      res.status(201).json({ message: "Artikkel edukalt loodud", article });
    } catch (error) {
      next(error);
    }
  };

    getEditArticle = async (req, res, next) => {
    try {
      const article = await this.articleService.getArticleById(req.params.id);
      res.status(200).json({ article });
    } catch (error) {
      next(error);
    }
  };

  updateArticle = async (req, res, next) => {
    try {
      const { name, slug, image, body, author_id, tags } = req.body || {};
      const article = await this.articleService.updateArticle(req.params.id, {
        name, slug, image, body, author_id, tags
      });
      res.status(200).json({ message: "Artikkel edukalt uuendatud", article });
    } catch (error) {
      next(error);
    }
  };

    deleteArticle = async (req, res, next) => {
    try {
      await this.articleService.deleteArticle(req.params.id);
      res.status(200).json({ message: "Artikkel edukalt kustutatud" });
    } catch (error) {
      next(error);
    }
  };
}

module.exports = ArticleAdminController;