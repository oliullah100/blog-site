import { useState } from "react";
import Blog from "./components/Blog";

export default function App() {
  const [blogs, setBlogs] = useState([
    {
      id: 1,
      title: "Blog 1",
      content: "This is the content of blog 1",
      author: "Author 1",
      date: "2023-01-01",
    },
    {
      id: 2,
      title: "Blog 2",
      content: "This is the content of blog 2",
      author: "Author 2",
      date: "2023-01-02",
    },
    {
      id: 3,
      title: "Blog 3",
      content: "This is the content of blog 3",
      author: "Author 3",
      date: "2023-01-03",
    },
  ]);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("");

  // for edit popup
  const [isEditing, setIsEditing] = useState(false);
  const [editBlog, setEditBlog] = useState(null);

  const deleteBlog = (id) => {
    setBlogs(blogs.filter((item) => item.id !== id));
  };

  const addBlog = (e) => {
    e.preventDefault();
    setBlogs([
      ...blogs,
      {
        id: blogs.length + 1,
        title,
        content,
        author,
        date: new Date().toISOString().slice(0, 10),
      },
    ]);
    setTitle("");
    setContent("");
    setAuthor("");
  };

  // when Edit button is clicked
  const handleEdit = (blog) => {
    setEditBlog(blog);
    setIsEditing(true);
  };

  // update form submit
  const handleUpdate = (e) => {
    e.preventDefault();

    setBlogs(
      blogs.map((b) =>
        b.id === editBlog.id ? editBlog : b
      )
    );

    setIsEditing(false);
    setEditBlog(null);
  };

  return (
    <div className="container mx-auto flex flex-col items-center justify-center">
      <h1 className="text-3xl font-bold">Blog</h1>

      {/* Add Blog Form */}
      <div className="border border-gray-300 rounded-md p-4 my-4">
        <form
          className="flex items-center flex-col space-y-2"
          onSubmit={addBlog}
        >
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            type="text"
            name="title"
            placeholder="Blog title"
            className="border border-gray-300 rounded-md px-4 py-2 mr-2"
          />

          <input
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            type="text"
            name="author"
            placeholder="Author"
            className="border border-gray-300 rounded-md px-4 py-2 mr-2"
          />

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            name="content"
            placeholder="Blog content"
            className="border border-gray-300 rounded-md px-4 py-2 mr-2"
          />

          <button
            type="submit"
            className="bg-[#007bff] text-white px-4 py-2 rounded-md cursor-pointer"
          >
            Add New Blog
          </button>
        </form>
      </div>

      {/* Blog List */}
      <div className="mt-5">
        {blogs.length === 0 ? (
          <p className="text-gray-500">No blogs available</p>
        ) : (
          blogs.map((item) => (
            <Blog
              key={item.id}
              blog={item}
              deleteBlog={deleteBlog}
              handleEdit={handleEdit}
            />
          ))
        )}
      </div>

      {/* Edit Popup */}
      {isEditing && (
        <div className="fixed inset-0 backdrop-blur-md bg-gradient-to-br from-white/10 via-gray-200/10 to-gray-900/10 flex justify-center items-center z-10 transition-all duration-300">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-6 w-[400px] border border-white/30">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Edit Blog</h2>
            <form onSubmit={handleUpdate} className="flex flex-col space-y-3">
              <input
                type="text"
                value={editBlog.title}
                onChange={(e) =>
                  setEditBlog({ ...editBlog, title: e.target.value })
                }
                className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="text"
                value={editBlog.author}
                onChange={(e) =>
                  setEditBlog({ ...editBlog, author: e.target.value })
                }
                className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <textarea
                value={editBlog.content}
                onChange={(e) =>
                  setEditBlog({ ...editBlog, content: e.target.value })
                }
                className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="bg-gray-400 text-white px-4 py-2 rounded-md hover:bg-gray-500 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
                >
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
