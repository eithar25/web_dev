const API_BASE_URL = "http://localhost:3000";

export const getAllPosts = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/posts`);
    if (!response.ok) {
      throw new Error(`HTTP error ${response.status}`);
    }
    return await response.json();
  } catch (err) {
    console.error("Failed to fetch posts:", err);
    return [];
  }
};

export const getPostDetails = async (postId) => {
  try {
    const [postRes, commentsRes] = await Promise.all([
      fetch(`${API_BASE_URL}/posts/${postId}`),
      fetch(`${API_BASE_URL}/posts/${postId}/comments`),
    ]);

    if (!postRes.ok) {
      throw new Error(`Failed to fetch post ${postId}: ${postRes.status}`);
    }
    if (!commentsRes.ok) {
      throw new Error(`Failed to fetch comments for post ${postId}: ${commentsRes.status}`);
    }

    const post = await postRes.json();
    const comments = await commentsRes.json();
    return { post, comments };
  } catch (err) {
    console.error(`Failed to load details for post ${postId}:`, err);
    return { post: null, comments: [] };
  }
};

export const createNewPost = async (newPostData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/posts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newPostData),
    });
    if (!response.ok) {
      throw new Error(`Failed to create post: ${response.status}`);
    }
    return await response.json();
  } catch (err) {
    console.error("Failed to create post:", err);
    throw err;
  }
};

export const createNewComment = async (postId, newCommentData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/posts/${postId}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newCommentData),
    });
    if (!response.ok) {
      throw new Error(`Failed to create comment: ${response.status}`);
    }
    return await response.json();
  } catch (err) {
    console.error(`Failed to create comment for post ${postId}:`, err);
    throw err;
  }
};