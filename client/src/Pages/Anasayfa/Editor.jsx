import React, { useMemo, useState } from "react";
import JoditEditor from "jodit-react";

const Editor = ({ initialValue = "", onChange }) => {
  // value yalnızca başlangıç içeriği; yazarken değişmediği için imleç yerinde kalır
  const [content] = useState(initialValue);

  // Her render'da yeni nesne oluşursa editör yeniden kurulabilir
  const config = useMemo(
    () => ({
      readonly: false,
      language: "tr",
      placeholder: "Yazmaya başla...",
      minHeight: 400,
      toolbarAdaptive: false,
      uploader: { insertImageAsBase64URI: true },
      buttons: [
        "paragraph", "|",
        "bold", "italic", "underline", "|",
        "ul", "ol", "|",
        "link", "image", "video", "|",
        "undo", "redo",
      ],
      style: { color: "#14213D", lineHeight: "1.8", padding: "20px" },
    }),
    []
  );

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-white/10">
      <div aria-hidden="true" className="h-2 bg-[#F4B740]" />
      {/* Tailwind'in sıfırladığı başlık ve liste stilleri */}
      <div className="text-[#14213D] [&_.jodit-wysiwyg_h1]:text-3xl [&_.jodit-wysiwyg_h1]:font-bold [&_.jodit-wysiwyg_h2]:text-2xl [&_.jodit-wysiwyg_h2]:font-bold [&_.jodit-wysiwyg_h3]:text-xl [&_.jodit-wysiwyg_h3]:font-bold [&_.jodit-wysiwyg_ul]:list-disc [&_.jodit-wysiwyg_ul]:pl-6 [&_.jodit-wysiwyg_ol]:list-decimal [&_.jodit-wysiwyg_ol]:pl-6">
        <JoditEditor
          value={content}
          config={config}
          onChange={(newContent) => onChange?.(newContent)}
        />
      </div>
    </div>
  );
};

export default Editor;