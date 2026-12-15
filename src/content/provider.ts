import { provider } from "../provider";

type Node = {
  type: string;
  value?: string;
  url?: string;
  children?: Node[];
};

const field = /\{provider\.(\w+)\}/g;

const fill = (text: string) =>
  text.replace(field, (_, key: string) => {
    if (!Object.hasOwn(provider, key)) throw new Error(`The provider has no "${key}".`);
    return provider[key as keyof typeof provider];
  });

const visit = (node: Node) => {
  if (node.type === "text" && node.value) node.value = fill(node.value);
  if (node.type === "link" && node.url) node.url = fill(node.url);
  node.children?.forEach(visit);
};

// Writes the provider's fields where a text says `{provider.name}` and the like, in its words and
// its links' addresses, so the provider is changed in one file.
export const fillProvider = () => visit;
