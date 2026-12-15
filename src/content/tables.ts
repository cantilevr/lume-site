type Node = {
  type: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: Node[];
};

const wrap = (node: Node) => {
  node.children = node.children?.map((child) => {
    wrap(child);
    return child.type === "element" && child.tagName === "table"
      ? { type: "element", tagName: "div", properties: { tabIndex: 0 }, children: [child] }
      : child;
  });
};

// A table scrolls sideways within its own box on a phone; the box is focusable so the keyboard
// can scroll it.
export const wrapTables = () => wrap;
