import { useRef, useCallback, useState } from "react";
import {
  Bold, Italic, Underline, Strikethrough, Heading1, Heading2, Heading3,
  List, ListOrdered, Quote, Link, Code, Image,
} from "lucide-react";

interface RichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
  minHeight?: string;
}

export default function RichTextEditor({ value, onChange, minHeight = "300px" }: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [urlType, setUrlType] = useState<"link" | "image">("link");
  const [urlValue, setUrlValue] = useState("");

  const exec = useCallback((command: string, value?: string) => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
    handleInput();
  }, []);

  const handleInput = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const insertUrl = () => {
    if (!urlValue.trim()) return;
    if (urlType === "link") {
      exec("createLink", urlValue);
    } else {
      exec("insertImage", urlValue);
    }
    setUrlValue("");
    setShowUrlInput(false);
  };

  const handlePaste = useCallback((e: React.ClipboardEvent) => {
    e.preventDefault();
    const text = e.clipboardData.getData("text/plain");
    document.execCommand("insertText", false, text);
    handleInput();
  }, []);

  const ToolbarButton = ({ onClick, title, children }: any) => (
    <button
      type="button"
      onMouseDown={(e) => { e.preventDefault(); onClick(); }}
      title={title}
      className="p-1.5 rounded hover:bg-muted transition-colors"
    >
      {children}
    </button>
  );

  return (
    <div className="border rounded-lg overflow-hidden">
      <div className="flex flex-wrap gap-0.5 p-2 border-b bg-muted/30">
        <ToolbarButton onClick={() => exec("bold")} title="Bold (Ctrl+B)">
          <Bold className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton onClick={() => exec("italic")} title="Italic (Ctrl+I)">
          <Italic className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton onClick={() => exec("underline")} title="Underline (Ctrl+U)">
          <Underline className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton onClick={() => exec("strikeThrough")} title="Strikethrough">
          <Strikethrough className="h-4 w-4" />
        </ToolbarButton>
        <div className="w-px h-5 bg-border mx-1 self-center" />
        <ToolbarButton onClick={() => exec("formatBlock", "<h1>")} title="Heading 1">
          <Heading1 className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton onClick={() => exec("formatBlock", "<h2>")} title="Heading 2">
          <Heading2 className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton onClick={() => exec("formatBlock", "<h3>")} title="Heading 3">
          <Heading3 className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton onClick={() => exec("formatBlock", "<p>")} title="Paragraph">
          <span className="text-xs font-medium">P</span>
        </ToolbarButton>
        <div className="w-px h-5 bg-border mx-1 self-center" />
        <ToolbarButton onClick={() => exec("insertUnorderedList")} title="Bullet List">
          <List className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton onClick={() => exec("insertOrderedList")} title="Numbered List">
          <ListOrdered className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton onClick={() => exec("formatBlock", "<blockquote>")} title="Blockquote">
          <Quote className="h-4 w-4" />
        </ToolbarButton>
        <div className="w-px h-5 bg-border mx-1 self-center" />
        <ToolbarButton onClick={() => { setUrlType("link"); setShowUrlInput(true); }} title="Insert Link">
          <Link className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton onClick={() => { setUrlType("image"); setShowUrlInput(true); }} title="Insert Image">
          <Image className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton onClick={() => exec("insertHTML", "<pre><code></code></pre>")} title="Code Block">
          <Code className="h-4 w-4" />
        </ToolbarButton>
      </div>

      {showUrlInput && (
        <div className="flex items-center gap-2 p-2 border-b bg-muted/20">
          <input
            type="text"
            value={urlValue}
            onChange={(e) => setUrlValue(e.target.value)}
            placeholder={urlType === "link" ? "Enter URL..." : "Enter image URL..."}
            className="flex-1 h-8 px-2 text-xs border rounded"
            autoFocus
            onKeyDown={(e) => { if (e.key === "Enter") insertUrl(); if (e.key === "Escape") setShowUrlInput(false); }}
          />
          <button
            type="button"
            onClick={insertUrl}
            className="px-3 h-8 text-xs bg-primary text-primary-foreground rounded hover:bg-primary/90"
          >
            Insert
          </button>
          <button
            type="button"
            onClick={() => setShowUrlInput(false)}
            className="px-3 h-8 text-xs border rounded hover:bg-muted"
          >
            Cancel
          </button>
        </div>
      )}

      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        onInput={handleInput}
        onPaste={handlePaste}
        dangerouslySetInnerHTML={{ __html: value }}
        className="p-4 focus:outline-none prose prose-sm max-w-none"
        style={{ minHeight }}
      />
    </div>
  );
}
