import { loader } from "fumadocs-core/source";
import { defineDocs } from "fumadocs-mdx/macro";
import { metaSchema, pageSchema } from "fumadocs-core/source/schema";

const docs = defineDocs({
  dir: "content/docs",
  docs: { schema: pageSchema },
  meta: { schema: metaSchema },
});

// Docs live at the site root: /, /usage/, /architecture/ ...
export const source = loader(docs.toFumadocsSource(), { baseUrl: "/" });
