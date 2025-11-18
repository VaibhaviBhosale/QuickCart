import React, { Fragment } from "react";
import Layout from "../layout";

const BlogContent = () => {
  return (
    <Fragment>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="rounded-2xl bg-gradient-to-r from-indigo-50 via-white to-purple-50 p-6 md:p-8 mb-8 ring-1 ring-gray-200">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900">Blog</h1>
          <p className="mt-2 text-gray-600">Latest news and articles from QuickCart.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="group rounded-2xl bg-white shadow-sm ring-1 ring-gray-200 hover:shadow-lg hover:ring-gray-300 transition-all duration-300 overflow-hidden"
            >
              <div className="aspect-[16/9] w-full bg-gradient-to-br from-gray-100 to-gray-200 group-hover:from-indigo-50 group-hover:to-purple-50 transition-colors" />
              <div className="p-5">
                <span className="inline-flex items-center rounded-full bg-indigo-50 text-indigo-700 text-xs font-medium px-2.5 py-1 ring-1 ring-indigo-100">Update</span>
                <h2 className="mt-3 text-lg font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">Sample post #{i}</h2>
                <p className="mt-1 text-sm text-gray-600">Coming soon...</p>
                <div className="mt-4">
                  <button className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors">
                    Read more
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="h-4 w-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </Fragment>
  );
};

const Blog = () => {
  return (
    <Fragment>
      <Layout children={<BlogContent />} />
    </Fragment>
  );
};

export default Blog;
