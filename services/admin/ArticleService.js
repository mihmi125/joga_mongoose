const ArticleService = require('../ArticleService');

class ArticleAdminService extends ArticleService {
  createArticle = async (data) => {
    return await this.articleRepository.create({
      ...data,
      published: new Date()
    });
  };
}

module.exports = ArticleAdminService;