WINDOWS ROLLUP APPLICATION CONTROL FIX

The package.json now overrides Rollup with @rollup/wasm-node, so Vite does not need to load the blocked rollup.win32-x64-msvc.node native addon.

In PowerShell, open this project folder and run:

Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
Remove-Item -Force package-lock.json -ErrorAction SilentlyContinue
npm install
npm run dev

If the same error persists, confirm package resolution:
npm ls rollup

The resolved Rollup package should be @rollup/wasm-node. The project/package name is ecommerce-studio. To rename later, edit the "name" field in package.json and rename the folder.
