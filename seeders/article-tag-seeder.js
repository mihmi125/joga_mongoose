module.exports = {
  async up(articleModel, tagModel) {
    const articleTags = {
      'introduction-to-ashtanga': ['yogapractice', 'wellness', 'sport'],
      'morning-vinyasa-flow-routine': ['yogapractice', 'yogainspiration'],
      'secrets-of-a-yoga-teacher': ['yogateacher', 'spiritual', 'wellness']
    };

    for (const [slug, names] of Object.entries(articleTags)) {
      const tags = await tagModel.find({ name: { $in: names } });

      if (tags.length !== names.length) {
        throw new Error('Run TagSeeder first');
      }

      await articleModel.updateOne(
        { slug },
        { $addToSet: { tags: { $each: tags.map(tag => tag._id) } } }
      );
    }
  }
};