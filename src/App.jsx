import { useState, useEffect } from "react";
import { analyzeContent } from "./aiService";
import {fetchPosts,createPost,deletePost,updatePost} from "./crudService";

import "./App.css";

export default function App() {
  const [posts, setPosts] = useState([]);
  const [text, setText] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [editStatus, setEditStatus] = useState("");
  const [editLoading, setEditLoading] = useState(false);

  useEffect(() => {
    loadPosts();
  }, []);

  // ---------------- LOAD ----------------
  async function loadPosts() {
    const { data } = await fetchPosts();
    if (data) setPosts(data);
  }

  // ---------------- CREATE ----------------
  async function handleCreate() {
    const content = text.trim();
    if (!content) return setStatus("Please write something.");

    setLoading(true);
    setStatus("Analyzing...");

    try {
      const ai = await analyzeContent(content);

      if (ai.result.label === "unsafe content") {
        setStatus("Blocked by AI system");
        setLoading(false);
        return;
      }

      const { data, error } = await createPost(content);

      if (!error && data) {
        setPosts((prev) => [...data, ...prev]);
        setText("");
        setStatus("Posted successfully");
      } else {
        setStatus("Database error");
      }

    } catch (err) {
      setStatus("Error: " + err.message);
    }

    setLoading(false);
  }

  // ---------------- DELETE ----------------
  async function handleDelete(id) {
    await deletePost(id);
    setPosts((prev) => prev.filter((p) => p.id !== id));
  }

  // ---------------- EDIT ----------------
  function startEdit(post) {
    setEditingId(post.id);
    setEditText(post.content);
    setEditStatus("");
  }

  function cancelEdit() {
    setEditingId(null);
    setEditText("");
    setEditStatus("");
  }

  // ---------------- UPDATE ----------------
  async function handleUpdate(id) {
    const content = editText.trim();
    if (!content) return setEditStatus("Cannot be empty");

    setEditLoading(true);
    setEditStatus("Checking...");

    try {
      const ai = await analyzeContent(content);

      if (ai.result.label === "unsafe content") {
        setEditStatus("Blocked by AI system");
        setEditLoading(false);
        return;
      }

      const { error } = await updatePost(id, content);

      if (!error) {
        setPosts((prev) =>
          prev.map((p) =>
            p.id === id ? { ...p, content } : p
          )
        );

        setEditingId(null);
        setEditStatus("Updated!");
      }

    } catch (err) {
      setEditStatus("Error: " + err.message);
    }

    setEditLoading(false);
  }

  // ---------------- STATUS ----------------
  function statusClass(msg) {
    if (!msg) return "status-muted";
    if (msg.includes("success") || msg.includes("Updated") || msg.includes("Posted"))
      return "status-safe";
    if (msg.includes("Blocked") || msg.includes("error"))
      return "status-error";
    return "status-warn";
  }

  return (
    <div className="app-container">

      <h1 className="town">TownHall with Ollama</h1>

      {/* CREATE */}
      <div className="card">
        <textarea
          rows={4}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write something..."
        />

        <div className="row">
          <span className={statusClass(status)}>{status}</span>

          <button 
            className="btn-primary"
            onClick={handleCreate}
            disabled={loading}
          >
            {loading ? "Checking..." : "Post"}
          </button>
        </div>
      </div>

      {/* POSTS */}
      <div className="posts-section">

        {posts.length === 0 ? (
          <div className="empty">No posts yet</div>
        ) : (
          posts.map((post) => (
            <div key={post.id} className="post">

              {editingId === post.id ? (
                <>
                  <textarea
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                  />

                  <div className="row">
                    <span className={statusClass(editStatus)}>
                      {editStatus}
                    </span>

                    <div>
                      <button onClick={cancelEdit}>Cancel</button>
                      <button onClick={() => handleUpdate(post.id)}>
                        {editLoading ? "Checking..." : "Save"}
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <p>{post.content}</p>

                  <div class="styles" className="row">
                    <button onClick={() => startEdit(post)}>Edit</button>
                    <button onClick={() => handleDelete(post.id)}>
                      Delete
                    </button>
                  </div>
                </>
              )}

            </div>
          ))
        )}

      </div>
    </div>
  );
}