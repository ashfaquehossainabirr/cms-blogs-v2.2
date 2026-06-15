import { useState } from "react";
import { savePost } from "../cmsStore";

function Posts() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    savePost({
      id: Date.now(),
      title,
      slug: title.toLowerCase().replace(/\s+/g, "-"),
      content,
      date: new Date().toDateString(),
    });

    alert("Post published");
    setTitle("");
    setContent("");
  };

  return (
    <>
      <h1>Create Post</h1>

      <form className="post-form" onSubmit={handleSubmit}>
        <input
          placeholder="Post title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Post content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />

        <button>Publish</button>
      </form>
    </>
  );
}

export default Posts;