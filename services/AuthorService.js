class AuthorService {
  constructor(authorRepository) {
    this.authorRepository = authorRepository;
  }

  getAllAuthors = async () => {
    return await this.authorRepository.findAll();
  };

  getAuthorArticles = async (id) => {
    const author = await this.authorRepository.findByIdWithArticles(id);
    if (!author) {
      const error = new Error("Autorit ei leitud");
      error.status = 404;
      throw error;
    }
    return author;
  };
}

module.exports = AuthorService;