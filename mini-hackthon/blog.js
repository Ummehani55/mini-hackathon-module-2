// blog.js
import { auth, db, storage } from "./firebase.js";
import { collection, addDoc, getDocs, doc, deleteDoc, updateDoc } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";
import { ref, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-storage.js";

// CREATE BLOG
export const createBlog = async () => {
  const title = document.getElementById("blogTitle").value;
  const content = document.getElementById("blogContent").value;
  const category = document.getElementById("blogCategory").value;
  const imageFile = document.getElementById("blogImage").files[0];

  if (!title || !content || !imageFile) {
    alert("All fields are required!");
    return;
  }

  try {
    const imageRef = ref(storage, `blog-images/${Date.now()}-${imageFile.name}`);
    await uploadBytes(imageRef, imageFile);
    const imageURL = await getDownloadURL(imageRef);

    await addDoc(collection(db, "blogs"), {
      title,
      content,
      category,
      imageURL,
      uid: auth.currentUser.uid,
      createdAt: Date.now()
    });

    alert("Blog Created!");
    
    // Clear form
    document.getElementById("blogTitle").value = "";
    document.getElementById("blogContent").value = "";
    document.getElementById("blogImage").value = "";

    loadBlogs(); // Refresh blogs
  } catch (err) {
    alert("Error creating blog: " + err.message);
  }
};

// LOAD BLOGS
export const loadBlogs = async () => {
  const blogFeed = document.getElementById("blogFeed");
  blogFeed.innerHTML = "";

  const querySnapshot = await getDocs(collection(db, "blogs"));
  querySnapshot.forEach((docSnap) => {
    const blog = docSnap.data();
    const blogId = docSnap.id;

    const card = document.createElement("div");
    card.className = "blog-card";
    card.innerHTML = `
      <img src="${blog.imageURL}" alt="${blog.title}">
      <div class="blog-content">
        <h3>${blog.title}</h3>
        <p>${blog.content}</p>
        <p><b>Category:</b> ${blog.category}</p>
        <div class="blog-actions">
          ${blog.uid === auth.currentUser.uid
            ? `<button class="edit-btn" onclick="editBlog('${blogId}', '${blog.title}', '${blog.content}', '${blog.category}')">Edit</button>
               <button class="delete-btn" onclick="deleteBlog('${blogId}')">Delete</button>`
            : ''
          }
        </div>
      </div>
    `;
    blogFeed.appendChild(card);
  });
};

// DELETE BLOG
window.deleteBlog = async (id) => {
  if (confirm("Are you sure you want to delete this blog?")) {
    await deleteDoc(doc(db, "blogs", id));
    loadBlogs();
  }
};

// EDIT BLOG
window.editBlog = async (id, oldTitle, oldContent, oldCategory) => {
  const newTitle = prompt("Edit Title", oldTitle);
  const newContent = prompt("Edit Content", oldContent);
  const newCategory = prompt("Edit Category", oldCategory);

  if (!newTitle || !newContent || !newCategory) return;

  await updateDoc(doc(db, "blogs", id), {
    title: newTitle,
    content: newContent,
    category: newCategory
  });

  loadBlogs();
};
