import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import styles from "./AddPost.module.css";

import { createPost } from "../../../redux/posts/posts-thunks";
import { selectPostsLoading } from "../../../redux/posts/posts-selectors";

export default function AddPost({ onClose }) {
  const dispatch = useDispatch();
  const loading = useSelector(selectPostsLoading);

  const [caption, setCaption] = useState("");
  const [image, setImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image || !caption.trim()) {
      alert("Please select an image and add a caption");
      return;
    }

    const formData = new FormData();
    formData.append("image", image);
    formData.append("caption", caption);

    try {
      await dispatch(createPost(formData));
      setCaption("");
      setImage(null);
      setPreviewUrl("");
      if (onClose) onClose();
    } catch (error) {
      console.error("Error creating post:", error);
    }
  };

  return (
    <div className={styles.addPost}>
      <h2>Create New Post</h2>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.imageUpload}>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            id="imageInput"
            className={styles.fileInput}
          />
          <label htmlFor="imageInput" className={styles.fileLabel}>
            {previewUrl ? (
              <img src={previewUrl} alt="Preview" className={styles.preview} />
            ) : (
              <div className={styles.uploadPlaceholder}>
                <p>Click to select an image</p>
              </div>
            )}
          </label>
        </div>

        <div className={styles.captionInput}>
          <textarea
            placeholder="Write a caption..."
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            rows={4}
            className={styles.textarea}
          />
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            onClick={onClose}
            className={styles.cancelBtn}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading || !image || !caption.trim()}
            className={styles.submitBtn}
          >
            {loading ? "Posting..." : "Post"}
          </button>
        </div>
      </form>
    </div>
  );
}