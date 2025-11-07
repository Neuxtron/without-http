import { tags } from "@lezer/highlight";
import { HighlightStyle } from "@codemirror/language";

export const httpMethods = ["GET", "POST", "PUT", "DELETE"]
export const jsonHighlightStyle = HighlightStyle.define([
  {
    tag: tags.propertyName,
    color: "#9CDCFE",
  },
  {
    tag: tags.string,
    color: "#CE9178",
  },
  {
    tag: tags.number,
    color: "#B5CEA8",
  },
  {
    tag: tags.bool,
    color: "#569CD6",
  },
  {
    tag: tags.null,
    color: "#569CD6",
  },
  {
    tag: [
      tags.brace,
      tags.squareBracket,
      tags.paren
    ],
    color: "#D4D4D4",
  },
  {
    tag: tags.punctuation,
    color: "#D4D4D4",
  },
  {
    tag: tags.lineComment,
    color: "#6A9955",
    fontStyle: "italic",
  }
]);