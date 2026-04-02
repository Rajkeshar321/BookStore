const {db}=require('../db/index.js');
const {booksTable}=require('../models/books.model.js');

const {eq}=require('drizzle-orm');

exports.getAllBooks=async function(req, res){
    const books=await db.select().from(booksTable);
    return res.json(books);
}

exports.getBookbyId=async function(req, res){
     const id=req.params.id;
    const [book] =await db.select().from(booksTable).where(table => eq(table.id, id)).limit(1);

    if(!book){
        return res.status(404).json({message: `Book with ${`id`} not found!`});
    }
    return res.json(book);

} 

exports.createBook=async function(req, res){
    
    
    const {title, author, authorId}= req.body;

    if(!title || title === "")
      return res.status(400).json({error: "title is required"});

   const result = await db.insert(booksTable).values({
        title: title,
        authorId: authorId,
        author: author,
    }).returning({
        id: booksTable.id
    });

    return res.status(201).json({message: "Book creation success", id: result.id});

};

exports.deleteBookbyId=async function(req, res){
    const id=await req.params.id;

    await db.delete(booksTable).where(eq(booksTable.id, id));

    return res.status(200).json({message: "deleted successfully"});
}