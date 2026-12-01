class TagController {
  constructor(tagService) {
    this.tagService = tagService;
  }

  getTagArticles = async (req, res, next) => {
    try {
      const tag = await this.tagService.getTagArticles(req.params.name);
      res.status(200).json({ tag });
    } catch (error) {
      next(error);
    }
  };
}

module.exports = TagController;