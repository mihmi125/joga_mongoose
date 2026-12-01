const express = require("express");

const Article = require("./models/Article");
const Author = require("./models/Author");

const ArticleRepository = require("./repositories/ArticleRepository");
const ArticleService = require("./services/ArticleService");
const ArticleController = require("./controllers/ArticleController");
const ArticleRouter = require("./routes/ArticleRouter");

const ArticleAdminRepository = require("./repositories/admin/ArticleRepository");
const ArticleAdminService = require("./services/admin/ArticleService");
const ArticleAdminController = require("./controllers/admin/ArticleController");
const ArticleAdminRouter = require("./routes/admin/ArticleRouter");

const AuthorRepository = require("./repositories/AuthorRepository");
const AuthorService = require("./services/AuthorService");
const AuthorController = require("./controllers/AuthorController");
const AuthorRouter = require("./routes/AuthorRouter");

const Tag = require("./models/Tag");
const TagRepository = require("./repositories/TagRepository");
const TagService = require("./services/TagService");
const TagController = require("./controllers/TagController");
const TagRouter = require("./routes/TagRouter");

const errorHandler = require("./middleware/errorHandler");

class Application {

    constructor(database) {
        this.database = database;
        this.app = express();
        this.port = process.env.PORT || 3012;

        this.initMiddlewares();
        this.initRoutes();
    }

    initMiddlewares() {
        this.app.use(express.json());
        this.app.use(express.urlencoded({ extended: true }));
    }

    initRoutes() {
        const articleRepository = new ArticleRepository(Article, Author);
        const articleService = new ArticleService(articleRepository);
        const articleController = new ArticleController(articleService);
        const articleRouter = new ArticleRouter(articleController);

        const articleAdminRepository = new ArticleAdminRepository(Article, Author);
        const articleAdminService = new ArticleAdminService(articleAdminRepository);
        const articleAdminController = new ArticleAdminController(articleAdminService);
        const articleAdminRouter = new ArticleAdminRouter(articleAdminController);

        const authorRepository = new AuthorRepository(Author, Article);
        const authorService = new AuthorService(authorRepository);
        const authorController = new AuthorController(authorService);
        const authorRouter = new AuthorRouter(authorController);

        const tagRepository = new TagRepository(Tag);
        const tagService = new TagService(tagRepository);
        const tagController = new TagController(tagService);
        const tagRouter = new TagRouter(tagController);

        this.app.use("/", articleRouter.getRouter());
        this.app.use("/admin", articleAdminRouter.getRouter());
        this.app.use("/", authorRouter.getRouter());
        this.app.use("/", tagRouter.getRouter());

        // Keskne veahaldus (peab olema viimane)
        this.app.use(errorHandler);
    }

    start() {
        this.app.listen(this.port, () => {
            console.log(`Server is running on port ${this.port}`);
        });
    }
}

module.exports = Application;