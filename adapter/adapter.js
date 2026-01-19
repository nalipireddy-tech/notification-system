const xml2js = require("xml2js");

const xmlInput = `
<bookstore>
  <book category="fantasy">
    <title lang="en">A Song of Ice and Fire</title>
    <author>George R. R. Martin</author>
    <year>1996</year>
    <price>29.99</price>
  </book>
</bookstore>
`;

const parser = new xml2js.Parser({ explicitArray: false });

parser.parseString(xmlInput, (err, result) => {
  if (err) throw err;

  const book = result.bookstore.book;

  const adaptedOutput = {
    bookstore: {
      bookname: `${book.title}, ${book.author}`
    }
  };

  console.log(JSON.stringify(adaptedOutput, null, 2));
});
