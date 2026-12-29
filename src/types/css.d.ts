// Ambient declaration for global CSS side-effect imports, e.g. import "./globals.css".
// Next handles CSS at build time. This stops the editor's TypeScript server from
// flagging the import (TS2882) when it has not picked up next-env.d.ts.
declare module "*.css";
