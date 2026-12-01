const mapToEntity = require('../utils/mapToEntity');

class TagRepository {
  constructor(TagModel) {
    this.Tag = TagModel;
  }

  findByNameWithArticles = async (name) => {
    const tag = await this.Tag.findOne({ name })
      .populate('articles')
      .lean();
    if (!tag) return null;

    return {
      ...mapToEntity(tag),
      articles: tag.articles.map(mapToEntity)
    };
  };
}

module.exports = TagRepository;