// src/pages/DynamicPage.jsx
import { useParams } from "react-router-dom";
import { getDynamicPage } from "../lib/api";

export default function DynamicPage() {
  const { slug } = useParams();
  const { data, isLoading } = getDynamicPage(slug);
  const page = data?.data ?? {};
  console.log(page);

  if (isLoading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-400 text-sm">Loading...</div>
      </div>
    );

  return (
    <div className="bg-white min-h-screen py-20">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
          {page.page_title}
        </h1>
        <div
          className="prose prose-sm max-w-none text-gray-600 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: page.page_content }}
        />
      </div>
    </div>
  );
}
