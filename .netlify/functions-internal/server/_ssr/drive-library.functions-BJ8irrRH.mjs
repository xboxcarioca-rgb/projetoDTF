import { c as createServerRpc } from "./createServerRpc-wV0Vk4NU.mjs";
import { c as createServerFn } from "./index.mjs";
import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import { o as objectType, a2 as booleanType, a3 as arrayType, a0 as stringType } from "../_libs/zod.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "node:stream";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "async_hooks";
import "stream";
import "crypto";
import "../_libs/isbot.mjs";
const folderSchema = objectType({
  path: arrayType(stringType().min(10).max(256)).min(1).max(20).optional(),
  refresh: booleanType().optional()
});
const listArtLibrary_createServerFn_handler = createServerRpc({
  id: "b91b0565e66214823cf0cd35d9ddd465d3ca8c4fdbd820a57afe40b4ec3c6ea1",
  name: "listArtLibrary",
  filename: "src/lib/drive-library.functions.ts"
}, (opts) => listArtLibrary.__executeServer(opts));
const listArtLibrary = createServerFn({
  method: "POST"
}).inputValidator((input) => folderSchema.parse(input)).handler(listArtLibrary_createServerFn_handler, async ({
  data
}) => {
  const {
    assertAccessAuthenticated
  } = await import("./access-guard.server-BCiAOUgT.mjs");
  const {
    DRIVE_ROOT_FOLDER_ID,
    listDriveChildren
  } = await import("./drive-library.server-5EaeXdD3.mjs");
  await assertAccessAuthenticated();
  const path = data.path ?? [DRIVE_ROOT_FOLDER_ID];
  const files = await listDriveChildren(path, data.refresh === true);
  return {
    path,
    rootId: DRIVE_ROOT_FOLDER_ID,
    files
  };
});
export {
  listArtLibrary_createServerFn_handler
};
