import { supabase } from "./supabase";

// ---------------- FETCH POSTS ----------------
export async function fetchPosts() {
  const { data, error } = await supabase
    .from("posts")
    .select("*");

  return { data, error };
}

// ---------------- CREATE POST ----------------
export async function createPost(content) {
  const { data, error } = await supabase
    .from("posts")
    .insert([{ content }])
    .select();

  return { data, error };
}

// ---------------- DELETE POST ----------------
export async function deletePost(id) {
  const { error } = await supabase
    .from("posts")
    .delete()
    .eq("id", id);

  return { error };
}

// ---------------- UPDATE POST ----------------
export async function updatePost(id, content) {
  const { error } = await supabase
    .from("posts")
    .update({ content })
    .eq("id", id);

  return { error };
}