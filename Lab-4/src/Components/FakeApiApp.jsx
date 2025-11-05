import { useState, useEffect } from "react";
import PostForm from "./PostForm";
import PostsContainer from "./PostsContainer";

export default function FakeApiApp() {
    const URL = "https://jsonplaceholder.typicode.com/posts";
    const [data, setData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [newPost, setNewPost] = useState({ title: "", body: "" });

    //Fetch data from API
    useEffect(() => {
        fetchPosts();
    }, []);

    //Async function to fetch data
    const fetchPosts = async () => {
        const response = await fetch(URL);
        const data = await response.json();
        setData(data);
        setIsLoading(false);
    };

    //Event Handlers
    const handleAddPost = (e) => {
        e.preventDefault();
        if (newPost.title === "" || newPost.body === "") {
            alert("Please add a Title and Body before adding a Post!");
        } else {
            //Add new post at the beginning of the posts array
            setData((prevData) => [{ ...newPost }, ...prevData]);
            //Reset newPost state to clear form
            setNewPost({
                title: "",
                body: "",
            });
        }
    };

    const handleOnChange = (e) => {
        //Update newPOst state on input change
        setNewPost((prevPost) => {
            return {
                ...prevPost,
                [e.target.name]: e.target.value,
            };
        });
    };

    //Rendering Component
    return (
        <div>
            <h1>Fake API App</h1>
            {isLoading && <h2>"Loading..."</h2>}
            <PostForm
                handleAddPost={handleAddPost}
                handleOnChange={handleOnChange}
                newPost={newPost}
            />
            <PostsContainer data={data} />
        </div>
    );
}
