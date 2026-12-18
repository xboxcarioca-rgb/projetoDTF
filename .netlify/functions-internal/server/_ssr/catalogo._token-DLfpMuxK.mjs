import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { $ as Route$7, B as Button } from "./router-DNovGc9p.mjs";
import "../_libs/sonner.mjs";
import "./index.mjs";
import "../_libs/seroval.mjs";
import "../_libs/lovable.dev__mcp-js.mjs";
import "../_libs/zod-to-json-schema.mjs";
import "../_libs/modelcontextprotocol__server.mjs";
import { S as Shirt, a4 as Check, M as MessageCircle } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "async_hooks";
import "stream";
import "crypto";
import "node:stream";
import "../_libs/isbot.mjs";
import "../_libs/use-webmcp-tool.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/class-variance-authority.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "../_libs/radix-ui__react-label.mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
import "./client-Cw6Pc8wk.mjs";
import "./client.server-BMj2q4-x.mjs";
import "./payment-catalog-BI02nIC1.mjs";
import "../_libs/lovable.dev__email-js.mjs";
import "../_libs/zod.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "../_libs/jose.mjs";
import "../_libs/modelcontextprotocol__sdk.mjs";
import "../_libs/modelcontextprotocol__core.mjs";
function formatMoney(value) {
  const number = typeof value === "number" ? value : Number(value ?? 0);
  return number.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}
function PublishedCatalogPage() {
  const {
    batch,
    products
  } = Route$7.useLoaderData();
  const settings = batch.settings;
  const brandName = typeof settings.brandName === "string" && settings.brandName.trim() ? settings.brandName : "DTFLEXPRO";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "min-h-screen bg-background text-foreground", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "border-b border-border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold uppercase text-primary", children: "Catálogo digital" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "truncate text-xl font-black sm:text-2xl", children: brandName })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "shrink-0 rounded-md border border-border px-3 py-2 text-sm font-bold", children: [
        products.length,
        " produtos"
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-b border-border bg-card/50", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold uppercase text-primary", children: batch.category }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-2 max-w-4xl text-3xl font-black sm:text-5xl", children: batch.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 max-w-2xl text-muted-foreground", children: "Escolha sua estampa, confira as opções e envie o código do produto no atendimento." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "mx-auto max-w-7xl px-4 py-8 sm:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4", children: products.map((product) => {
      const data = product.product_data;
      const sizes = Array.isArray(data.sizes) ? data.sizes.join(", ") : "";
      const price = Number(data.salePrice) > 0 ? data.salePrice : data.price;
      const message = encodeURIComponent(`Olá! Tenho interesse no produto ${product.code} — ${product.name}.`);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "overflow-hidden rounded-lg border border-border bg-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-square bg-muted", children: product.mockup_url ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: product.mockup_url, alt: product.name, className: "h-full w-full object-cover" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid h-full place-items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shirt, { className: "size-12 text-muted-foreground" }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-black uppercase text-primary", children: product.code }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-1 text-lg font-black", children: product.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 line-clamp-3 text-sm text-muted-foreground", children: product.description }),
          sizes && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-3 flex items-center gap-1 text-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "size-3 text-primary" }),
            " Tamanhos: ",
            sizes
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-xl font-black", children: formatMoney(price) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "mt-4 h-11 w-full", asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: `https://wa.me/?text=${message}`, target: "_blank", rel: "noreferrer", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "size-4" }),
            " Tenho interesse"
          ] }) })
        ] })
      ] }, product.code);
    }) }) })
  ] });
}
export {
  PublishedCatalogPage as component
};
