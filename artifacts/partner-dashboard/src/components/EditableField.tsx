import { useState, useRef, useEffect } from "react";

interface Props {
  value: string;
  onChange: (v: string) => void;
  style?: React.CSSProperties;
  inputStyle?: React.CSSProperties;
  multiline?: boolean;
}

export default function EditableField({ value, onChange, style, inputStyle, multiline }: Props) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const ref = useRef<HTMLInputElement & HTMLTextAreaElement>(null);

  useEffect(() => {
    if (editing && ref.current) {
      ref.current.focus();
      ref.current.select();
    }
  }, [editing]);

  useEffect(() => {
    setDraft(value);
  }, [value]);

  const commit = () => {
    setEditing(false);
    if (draft.trim() !== "") onChange(draft.trim());
    else setDraft(value);
  };

  const baseInputStyle: React.CSSProperties = {
    ...style,
    ...inputStyle,
    background: "rgba(0,0,0,0.04)",
    border: "1.5px solid #2dc84d",
    borderRadius: 4,
    outline: "none",
    padding: "2px 6px",
    fontFamily: "inherit",
    width: "100%",
    minWidth: 60,
    boxSizing: "border-box",
  };

  if (editing) {
    if (multiline) {
      return (
        <textarea
          ref={ref as React.RefObject<HTMLTextAreaElement>}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) commit(); if (e.key === "Escape") { setEditing(false); setDraft(value); } }}
          style={{ ...baseInputStyle, resize: "none", rows: 1 } as React.CSSProperties}
          rows={1}
        />
      );
    }
    return (
      <input
        ref={ref as React.RefObject<HTMLInputElement>}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => { if (e.key === "Enter") commit(); if (e.key === "Escape") { setEditing(false); setDraft(value); } }}
        style={baseInputStyle}
      />
    );
  }

  return (
    <span
      onClick={() => setEditing(true)}
      title="Нажмите для редактирования"
      style={{
        ...style,
        cursor: "text",
        borderBottom: "1px dashed transparent",
        transition: "border-color 0.15s",
        display: "inline-block",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLSpanElement).style.borderBottomColor = "#aaa";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLSpanElement).style.borderBottomColor = "transparent";
      }}
    >
      {value}
    </span>
  );
}
