import { client } from "../../tina/__generated__/client";
import PostsNavBar from "./PostsNavBar";

export default async function Page() {
  const res = await client.queries.postConnection();
  const edges = res.data.postConnection.edges ?? [];
  edges.sort(
    (a, b) =>
      new Date(b?.node?.createdAt as string).getTime() -
      new Date(a?.node?.createdAt as string).getTime(),
  );

  return (
    <>
      <PostsNavBar />
      <main id="main-content">
        <div className="w-full md:max-w-2xl mx-auto px-8">
          <section className="pt-24! grid">
            <h1>All Posts</h1>
            {edges.map((post) => (
              <div key={post?.node?.id}>
                <a href={`/posts/${post?.node?._sys.filename}`}>
                  {post?.node?.title}
                </a>{" "}
                posted on{" "}
                {new Date(post?.node?.createdAt as string).toLocaleDateString(
                  "en",
                  {
                    month: "long",
                    year: "numeric",
                    day: "numeric",
                  },
                )}
              </div>
            ))}
          </section>
        </div>
      </main>
    </>
  );
}
