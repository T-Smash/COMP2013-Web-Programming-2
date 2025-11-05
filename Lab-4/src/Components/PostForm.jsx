export default function PostForm({ newPost, handleOnChange, handleAddPost }) {
    return (
        <div className="PostForm">
            <h2>Post Form</h2>
            <form action="" onSubmit={handleAddPost}>
                <label htmlFor="title">Title: </label>
                <input
                    type="text"
                    name="title"
                    value={newPost.title}
                    onChange={handleOnChange}
                />
                <br />
                <label htmlFor="body">Body: </label>
                <input
                    type="text"
                    name="body"
                    value={newPost.body}
                    onChange={handleOnChange}
                />
                <br />
                <button type="submit">Submit</button>
            </form>
        </div>
    );
}
