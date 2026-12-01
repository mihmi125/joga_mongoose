class AuthorController {
  constructor(authorService) {
    this.authorService = authorService;
  }

  getAllAuthors = async (req, res, next) => {
    try {
      const authors = await this.authorService.getAllAuthors();
      res.status(200).json({ authors });
    } catch (error) {
      next(error);
    }
  };

    getAuthorArticles = async (req, res, next) => {
    try {
      const { id } = req.params;
      if (!/^[a-f\d]{24}$/i.test(id)) {
        const error = new Error("Vigane autori identifikaator");
        error.status = 400;
        throw error;
      }

      const author = await this.authorService.getAuthorArticles(id);
      res.status(200).json({ author });
    } catch (error) {
      next(error);
    }
  };
}

module.exports = AuthorController;