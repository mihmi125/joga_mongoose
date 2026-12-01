const ArticleService = require('../ArticleService');

class ArticleAdminService extends ArticleService {
  createArticle = async (data) => {
    return await this.articleRepository.create({
      ...data,
      published: new Date()
    });
  };

    updateArticle = async (id, data) => {
    // saatmata väljad jäävad muutmata
    const changes = Object.fromEntries(
        Object.entries(data).filter(([, value]) => value !== undefined)
    );
    if (Object.keys(changes).length === 0) {
        const error = new Error("Muudetavad andmed puuduvad");
        error.status = 400;
        throw error;
    }

    const article = await this.articleRepository.update(id, changes);
    if (!article) {
        const error = new Error("Muudetavat artiklit ei leitud");
        error.status = 404;
        throw error;
    }
    return article;
    };

    deleteArticle = async (id) => {
    const deleted = await this.articleRepository.delete(id);
    if (!deleted) {
        const error = new Error("Kustutatavat artiklit ei leitud");
        error.status = 404;
        throw error;
    }
  };
}

module.exports = ArticleAdminService;