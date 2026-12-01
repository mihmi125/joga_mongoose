class ArticleAdminController {
  constructor(articleService) {
    this.articleService = articleService;
  }

  createArticle = async (req, res, next) => {
    try {
      const newArticle = await this.articleService.createArticle(req.body);
      res.status(201).json({
        message: "Artikkel edukalt loodud",
        article: newArticle
      });
    } catch (error) {
      next(error);
    }
  };

  getEditArticle = async (req, res, next) => {
    try {
      const { id } = req.params;
      const article = await this.articleService.getArticleById(id);
      res.status(200).json({ article });
    } catch (error) {
      next(error);
    }
  };

  updateArticle = async (req, res, next) => {
    try {
      const { id } = req.params;
      const updatedArticle = await this.articleService.updateArticle(id, req.body);
      res.status(200).json({
        message: "Artikkel edukalt uuendatud",
        article: updatedArticle
      });
    } catch (error) {
      next(error);
    }
  };

  deleteArticle = async (req, res, next) => {
    try {
      const { id } = req.params;
      await this.articleService.deleteArticle(id);
      res.status(200).json({
        message: "Artikkel edukalt kustutatud"
      });
    } catch (error) {
      next(error);
    }
  };
}

module.exports = ArticleAdminController;