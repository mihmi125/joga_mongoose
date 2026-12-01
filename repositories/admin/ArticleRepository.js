const mongoose = require('mongoose');
const ArticleRepository = require('../ArticleRepository');
const mapToEntity = require('../../utils/mapToEntity');

class ArticleAdminRepository extends ArticleRepository {
  create = async (data) => {
    const article = await this.Article.create(data);
    return mapToEntity(article.toObject());
  };

    update = async (id, data) => {
    if (!mongoose.isObjectIdOrHexString(id)) return null;
    const result = await this.Article.updateOne(
      { _id: id },
      { $set: data },
      { runValidators: true }
    );
    return result.matchedCount ? this.findById(id) : null;
  };

    delete = async (id) => {
    if (!mongoose.isObjectIdOrHexString(id)) return null;
    const result = await this.Article.deleteOne({ _id: id });
    return result.deletedCount ? true : null;
  };
}

module.exports = ArticleAdminRepository;