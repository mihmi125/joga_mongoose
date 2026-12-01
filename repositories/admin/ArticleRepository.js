const mongoose = require('mongoose');
const ArticleRepository = require('../ArticleRepository');
const mapToEntity = require('../../utils/mapToEntity');

class ArticleAdminRepository extends ArticleRepository {
  create = async (data) => {
    const article = await this.Article.create(data);
    return mapToEntity(article.toObject());
  };
}

module.exports = ArticleAdminRepository;