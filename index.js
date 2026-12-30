import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

let posts = [];

//Home page
app.get("/", (req,res) => {
    res.render("index.ejs", 
        {posts: posts}
    );
});

app.get("/create", (req, res) => {
    res.render("create.ejs");
});

// Handle new post submission
app.post("/create", (req, res) => {
    const newPost = {
        id: Date.now(),
        title: req.body.title,
        content: req.body.content,
        date: new Date().toLocaleDateString()
    };

    posts.push(newPost);

    res.redirect("/");
});

// View individual post
app.get("/post/:id", (req, res) => {
    const postId = req.params.id;

    const post = posts.find(post => post.id == postId);

    if (!post) {
        return res.status(404).send("Post not found!");
    }

    res.render("post.ejs", { post: post });
});

// Display edit post page
app.get("/edit/:id", (req, res) => {
    const postId = req.params.id;

    const post = posts.find(post => post.id == postId);

    if (!post) {
        return res.status(404).send("Post not found!");
    }

    res.render("edit.ejs", { post: post });
});

// Handle post editing
app.post("/edit/:id", (req, res) => {
    const postId = req.params.id;

    const post = posts.find(post => post.id == postId);

    if (!post) {
        return res.status(404).send("Post not found!");
    }

    post.title = req.body.title;
    post.content = req.body.content;

    res.redirect("/");
});

// Delete post
app.post("/delete/:id", (req, res) => {

    const postId = req.params.id;

    const postIndex = posts.findIndex(post => post.id == postId);

    if (postIndex === -1) {
        return res.status(404).send("Post not found!");
    }

    posts.splice(postIndex, 1);

    res.redirect("/");
});


/*app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});*/

app.listen(process.env.PORT || port, "0.0.0.0", () => {
    console.log(`Server running on port ${process.env.PORT || port}`);
});