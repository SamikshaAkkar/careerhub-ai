import { useEffect, useState } from "react";
import API from "../services/api";

function Posts() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    getPosts();
  }, []);

  // ==========================
  // GET
  // ==========================
  async function getPosts() {
    try {
      const response = await API.get("/posts");

      setPosts(response.data.slice(0, 5));
    } catch (error) {
      console.log(error);
    }
  }

  // ==========================
  // POST
  // ==========================
  async function createPost() {
    try {
      const response = await API.post("/posts", {
        title: "React Developer",
        body: "CareerHub AI Project",
        userId: 1,
      });

      console.log(response.data);

      alert("Post Created Successfully");
    } catch (error) {
      console.log(error);
    }
  }

  // ==========================
  // PUT
  // ==========================
  async function updatePost() {
    try {
      const response = await API.put("/posts/1", {
        title: "Updated React Developer",
        body: "Updated using Axios",
        userId: 1,
      });

      console.log(response.data);

      alert("Post Updated Successfully");
    } catch (error) {
      console.log(error);
    }
  }

  // ==========================
  // DELETE
  // ==========================
  async function deletePost() {
    try {
      await API.delete("/posts/1");

      alert("Post Deleted Successfully");
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div>
      <h1>Axios CRUD Operations</h1>

      {/* Buttons */}

      <button onClick={createPost}>
        Create Post
      </button>

      <button onClick={updatePost}>
        Update Post
      </button>

      <button onClick={deletePost}>
        Delete Post
      </button>

      <hr />

      {/* Display Posts */}

      {posts.map((post) => (
        <div
          key={post.id}
          style={{
            border: "1px solid gray",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "10px",
          }}
        >
          <h3>{post.title}</h3>

          <p>{post.body}</p>
        </div>
      ))}
    </div>
  );
}

export default Posts;