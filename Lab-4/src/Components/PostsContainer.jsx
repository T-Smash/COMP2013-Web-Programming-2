import PostCard from "./PostCard";

export default function PostsContainer({ data }) {
    return (
        <div>
            {data.map((post, index) => (
                <PostCard key={index} title={post.title} body={post.body} />
            ))}
        </div>
    );
}
