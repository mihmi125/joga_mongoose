const isObjectId = (id) => /^[a-f\d]{24}$/i.test(id);
const mapToEntity = require('../utils/mapToEntity');

class ArticleRepository {
  constructor(ArticleModel, AuthorModel) {
    this.Article = ArticleModel;
    this.Author = AuthorModel;
  }

  toArticle = (article) => ({ ...article, id: article._id.toString() });

  findAll = async () => {
    const articles = await this.Article.find().lean();
    return articles.map(mapToEntity);
  };

    findBySlug = async (slug) => {
    const article = await this.Article.findOne({ slug })
      .populate({ path: 'author_id', select: 'name' })
      .populate({ path: 'tags', select: 'name' })
      .lean();
    if (!article) return null;

    return {
      ...mapToEntity(article),
      author_id: mapToEntity(article.author_id),
      tags: (article.tags || []).map(mapToEntity)
    };
  };

  findById = async (id) => {
    if (!isObjectId(id)) return null;
    const article = await this.Article.findById(id).lean();
    return mapToEntity(article);
  };

  create = async (articleData) => {
    const article = await this.Article.create(articleData);
    return mapToEntity(article.toObject());
  };

  update = async (id, articleData) => {
    if (!isObjectId(id)) return null;
    const result = await this.Article.updateOne(
      { _id: id },
      { $set: articleData },
      { runValidators: true }
    );
    return result.matchedCount ? this.findById(id) : null;
  };

  delete = async (id) => {
    if (!isObjectId(id)) return null;
    const result = await this.Article.deleteOne({ _id: id });
    return result.deletedCount ? true : null;
  };
}

module.exports = ArticleRepository;