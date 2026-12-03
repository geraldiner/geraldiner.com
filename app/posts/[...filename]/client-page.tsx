"use client";

import { useTina } from "tinacms/dist/react";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import { PostQuery } from "../../../tina/__generated__/types";
import PostsNavBar from "../PostsNavBar";

interface ClientPageProps {
  query: string;
  variables: {
    relativePath: string;
  };
  data: PostQuery;
}

export default function Post(props: ClientPageProps) {
  // data passes though in production mode and data is updated to the sidebar data in edit-mode
  const { data } = useTina({
    query: props.query,
    variables: props.variables,
    data: props.data,
  });

  return (
    <>
      <PostsNavBar />
      <main id="main-content">
        <div className="w-full md:max-w-2xl mx-auto px-8">
          <article className="w-full">
            <header>
              <a href="/posts">Back to all posts</a>
              <h1>{data.post.title}</h1>
              {data.post.createdAt && (
                <span className="text-lg inline-block mb-10">
                  <time>
                    {new Date(data.post.createdAt).toLocaleDateString("en-us", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                </span>
              )}
            </header>
            <TinaMarkdown content={data.post.body} />
          </article>
        </div>
      </main>
    </>
  );
}
