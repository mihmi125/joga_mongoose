class TagService {
  constructor(tagRepository) {
    this.tagRepository = tagRepository;
  }

  getTagArticles = async (name) => {
    const tag = await this.tagRepository.findByNameWithArticles(name);
    if (!tag) {
      const error = new Error("Silti ei leitud");
      error.status = 404;
      throw error;
    }
    return tag;
  };
}

module.exports = TagService;