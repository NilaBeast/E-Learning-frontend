import { useSearchParams } from "react-router-dom";

export default function PDFViewer() {
  const [params] = useSearchParams();
  let url = params.get("url");

  if (!url) {
    return <p className="text-center mt-20">No PDF provided</p>;
  }

  // 🔥 FORCE INLINE VIEW
  if (!url.includes("response-content-disposition")) {
    url = url.replace(
      "/upload/",
      "/upload/response-content-disposition=inline/"
    );
  }

  return (
    <div className="min-h-screen pt-24 px-4">
      <div className="max-w-6xl mx-auto glass p-4 rounded-xl">
        <iframe
          src={url}
          title="PDF Viewer"
          className="w-full h-[80vh] rounded-lg border"
        />
      </div>
    </div>
  );
}
