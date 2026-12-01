import { client } from "../../tina/__generated__/client";
import PostsNavBar from "./PostsNavBar";

export default async function Page() {
  const { data } = await client.queries.postConnection();

  return (
    <>
      <PostsNavBar />
      <main id="main-content">
        <div className="w-full md:max-w-2xl mx-auto px-8">
          <section className="pt-24! grid">
            <h1>All Posts</h1>
            {data.postConnection.edges?.map((post) => (
              <div key={post?.node?.id}>
                <a href={`/posts/${post?.node?._sys.filename}`}>
                  {post?.node?.title}
                </a>
              </div>
            ))}
          </section>
        </div>
      </main>
    </>
  );
}
