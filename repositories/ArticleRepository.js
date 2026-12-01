const isObjectId = (id) => /^[a-f\d]{24}$/i.test(id);

class ArticleRepository {
  constructor(ArticleModel, AuthorModel) {
    this.Article = ArticleModel;
    this.Author = AuthorModel;
  }

  toArticle = (article) => ({ ...article, id: article._id.toString() });

  findAll = async () => {
    const articles = await this.Article.find().lean();
    return articles.map(this.toArticle);
  };

  findBySlug = async (slug) => {
    const article = await this.Article.findOne({ slug })
      .populate({ path: 'author_id', model: this.Author, select: 'name' })
      .lean();
    if (!article) return null;

    const { author_id: author, ...data } = article;
    return {
      ...this.toArticle(data),
      author_id: author ? author._id.toString() : null,
      author: author ? { id: author._id.toString(), name: author.name } : null
    };
  };

  findById = async (id) => {
    if (!isObjectId(id)) return null;
    const article = await this.Article.findById(id).lean();
    return article ? this.toArticle(article) : null;
  };

  create = async (articleData) => {
    const article = await this.Article.create(articleData);
    return this.toArticle(article.toObject());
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