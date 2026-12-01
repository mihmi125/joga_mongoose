class AuthorRepository {
  constructor(AuthorModel, ArticleModel) {
    this.Author = AuthorModel;
    this.Article = ArticleModel;
  }

  findAll = async () => {
    const authors = await this.Author.find().lean();
    return authors.map((author) => ({ ...author, id: author._id.toString() }));
  };

  findByIdWithArticles = async (id) => {
    const author = await this.Author.findById(id).lean();
    if (!author) return null;

    const articles = await this.Article.find({ author_id: author._id })
      .select('name')
      .lean();

    return {
      ...author,
      id: author._id.toString(),
      articles: articles.map((a) => ({ id: a._id.toString(), name: a.name }))
    };
  };
}

module.exports = AuthorRepository;