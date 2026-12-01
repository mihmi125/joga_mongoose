class ArticleService {
  constructor(articleRepository) {
    this.articleRepository = articleRepository;
  }

  getAllArticles = async () => {
    return await this.articleRepository.findAll();
  };

  getArticleBySlug = async (slug) => {
    const article = await this.articleRepository.findBySlug(slug);
    if (!article) {
      const error = new Error("Artiklit ei leitud");
      error.status = 404;
      throw error;
    }
    return article;
  };

  getArticleById = async (id) => {
    const article = await this.articleRepository.findById(id);
    if (!article) {
      const error = new Error("Artiklit ei leitud");
      error.status = 404;
      throw error;
    }
    return article;
  };

  createArticle = async (articleData) => {
    const { name, slug, image, body, published, author_id } = articleData;

    if (!name || !slug || !body) {
      const error = new Error("Kohustuslikud väljad (name, slug, body) on puudu");
      error.status = 400;
      throw error;
    }

    return await this.articleRepository.create({
      name,
      slug,
      image: image || "default.jpg",
      body,
      published: published || new Date(),
      author_id: author_id || null
    });
  };
}

module.exports = ArticleService;