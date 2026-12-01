const mongoose = require('mongoose');
const mapToEntity = require('../utils/mapToEntity');

class AuthorRepository {
  constructor(AuthorModel, ArticleModel) {
    this.Author = AuthorModel;
    this.Article = ArticleModel;
  }

  findAll = async () => {
    const authors = await this.Author.find().lean();
    return authors.map(mapToEntity);
  };

  findByIdWithArticles = async (id) => {
    if (!mongoose.isObjectIdOrHexString(id)) return null;

    const author = await this.Author.findById(id)
      .populate('articles')
      .lean();
    if (!author) return null;

    return {
      ...mapToEntity(author),
      articles: author.articles.map(mapToEntity)
    };
  };
}

module.exports = AuthorRepository;