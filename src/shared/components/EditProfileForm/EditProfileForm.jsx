import { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import Button from "../Button/Button";
import { updateProfile } from "../../../redux/auth/auth-slice";
import { updateProfileThunk, uploadProfilePhotoThunk } from "../../../redux/auth/auth-thunks";
import { selectProfile } from "../../../redux/auth/auth-selectors";

import styles from "./EditProfileForm.module.css";

export default function EditProfileForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const profileData = useSelector(selectProfile);

  const [form, setForm] = useState({
    username: "",
    website: "",
    about: "",
  });

  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);

  const handleNewPhoto = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (file && file.type.startsWith('image/')) {
        setSelectedPhoto(file);
        // Create preview URL
        const reader = new FileReader();
        reader.onloadend = () => {
          setPhotoPreview(reader.result);
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  };

  useEffect(() => {
    setForm({
      username: profileData.username || "",
      website: profileData.website || "",
      about: profileData.about || "",
    });
    setPhotoPreview(null);
    setSelectedPhoto(null);
  }, [profileData]);

  const ABOUT_LIMIT = 150;

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      // First, upload photo if selected
      if (selectedPhoto) {
        await dispatch(uploadProfilePhotoThunk(selectedPhoto)).unwrap();
        console.log("Photo uploaded successfully");
      }

      // Then update profile data
      await dispatch(updateProfileThunk(form)).unwrap();
      console.log("Profile saved successfully:", form);
      navigate("/myprofile");
    } catch (error) {
      console.error("Error saving profile:", error);
    }
  };

  const aboutCount = form.about.length;
  const aboutOver = aboutCount > ABOUT_LIMIT;

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h2 className={styles.edit}>Edit profile</h2>
        <div className={styles.headerRow}>
          <div className={styles.brandBlock}>
            <div className={styles.UserImg}>
                <img src={photoPreview || profileData.photo || "logoEditForm.png"} alt="profile" />
            </div>
           </div>

          <Button onClick={handleNewPhoto} className={styles.photoBtn}>New photo</Button>
        </div>

        <form onSubmit={onSubmit} className={styles.form}>
          {/* Username */}
          <label className={styles.label}>
            <span className={styles.labelText}>Username</span>
            <input
              className={styles.input}
              type="text"
              name="username"
              value={form.username}
              onChange={onChange}
              placeholder="your-username"
            />
          </label>

          {/* Website */}
          <label className={styles.label}>
            <span className={styles.labelText}>Website</span>
            <div className={styles.inputWithIcon}>
              <span className={styles.linkIcon} aria-hidden="true">
                {/* маленька svg-іконка посилання */}
                <svg width="16" height="16" viewBox="0 0 24 24">
                  <path d="M3.9 12a4.1 4.1 0 0 1 4.1-4.1h3v2h-3a2.1 2.1 0 0 0 0 4.2h3v2h-3A4.1 4.1 0 0 1 3.9 12Zm12.1-2.1h-3v-2h3a4.1 4.1 0 1 1 0 8.2h-3v-2h3a2.1 2.1 0 0 0 0-4.2Z" fill="currentColor"/>
                  <path d="M8 11h8v2H8z" fill="currentColor"/>
                </svg>
              </span>
              <input
                className={styles.input}
                type="url"
                name="website"
                value={form.website}
                onChange={onChange}
                placeholder="https://example.com"
              />
            </div>
          </label>

          {/* About */}
          <label className={styles.label}>
            <span className={styles.labelText}>About</span>
            <div className={styles.textareaWrap}>
              <textarea
                className={`${styles.textarea} ${aboutOver ? styles.textareaError : ""}`}
                name="about"
                value={form.about}
                onChange={onChange}
                rows={4}
                maxLength={ABOUT_LIMIT} // якщо хочеш дозволити перевищення — прибери maxLength
              />
              <span className={`${styles.counter} ${aboutOver ? styles.counterError : ""}`}>
                {aboutCount} / {ABOUT_LIMIT}
              </span>
            </div>
          </label>

          <div className={styles.actions}>
            <button className={styles.saveBtn} type="submit">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
}
