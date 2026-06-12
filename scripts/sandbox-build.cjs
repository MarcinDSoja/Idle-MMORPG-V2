const fs = require("fs");
const path = require("path");
const parser = require("@babel/parser");
const traverse = require("@babel/traverse").default;
const generate = require("@babel/generator").default;
const t = require("@babel/types");

const root = path.resolve(__dirname, "..");
const dist = path.join(root, "dist");
const moduleFiles = {
  "./src/gameData.js": path.join(root, "src", "gameData.js"),
  "./src/gameLogic.js": path.join(root, "src", "gameLogic.js"),
  "./src/storage.js": path.join(root, "src", "storage.js"),
  "./src/App.jsx": path.join(root, "src", "App.jsx"),
  "./src/main.jsx": path.join(root, "src", "main.jsx")
};

const vendorFiles = {
  react: path.join(root, "node_modules", "react", "cjs", "react.production.js"),
  "react-dom": path.join(root, "node_modules", "react-dom", "cjs", "react-dom.production.js"),
  scheduler: path.join(root, "node_modules", "scheduler", "cjs", "scheduler.production.js"),
  "react-dom/client": path.join(root, "node_modules", "react-dom", "cjs", "react-dom-client.production.js")
};

function parseSource(source, isJsx) {
  return parser.parse(source, {
    sourceType: "module",
    plugins: isJsx ? ["jsx"] : []
  });
}

function requireCall(id) {
  return t.callExpression(t.identifier("require"), [t.stringLiteral(id)]);
}

function reactMember(name) {
  return t.memberExpression(t.identifier("React"), t.identifier(name));
}

function jsxNameToExpression(name) {
  if (t.isJSXIdentifier(name)) {
    if (/^[a-z]/.test(name.name)) return t.stringLiteral(name.name);
    return t.identifier(name.name);
  }
  if (t.isJSXMemberExpression(name)) {
    return t.memberExpression(jsxNameToExpression(name.object), t.identifier(name.property.name));
  }
  return t.stringLiteral("span");
}

function jsxAttributeName(name) {
  if (t.isJSXIdentifier(name)) return name.name;
  return `${name.namespace.name}:${name.name.name}`;
}

function cleanJsxText(value) {
  const lines = value.replace(/\t/g, " ").split(/\r?\n/);
  let text = "";
  lines.forEach((line, index) => {
    const trimmed = line.replace(/\s+/g, " ").trim();
    if (!trimmed) return;
    if (index > 0 && text) text += " ";
    text += trimmed;
  });
  return text;
}

function buildProps(attributes) {
  const props = [];
  const spreads = [];
  attributes.forEach(attribute => {
    if (t.isJSXSpreadAttribute(attribute)) {
      if (props.length) {
        spreads.push(t.objectExpression(props.splice(0)));
      }
      spreads.push(attribute.argument);
      return;
    }
    const key = jsxAttributeName(attribute.name);
    let value = t.booleanLiteral(true);
    if (t.isStringLiteral(attribute.value)) value = attribute.value;
    if (t.isJSXExpressionContainer(attribute.value)) value = attribute.value.expression;
    props.push(t.objectProperty(t.stringLiteral(key), value));
  });
  if (!spreads.length) return props.length ? t.objectExpression(props) : t.nullLiteral();
  if (props.length) spreads.push(t.objectExpression(props));
  return t.callExpression(t.memberExpression(t.identifier("Object"), t.identifier("assign")), [
    t.objectExpression([]),
    ...spreads
  ]);
}

function buildChildren(children) {
  const output = [];
  children.forEach(child => {
    if (t.isJSXText(child)) {
      const text = cleanJsxText(child.value);
      if (text) output.push(t.stringLiteral(text));
      return;
    }
    if (t.isJSXExpressionContainer(child)) {
      if (!t.isJSXEmptyExpression(child.expression)) output.push(child.expression);
      return;
    }
    if (t.isJSXSpreadChild(child)) {
      output.push(child.expression);
      return;
    }
    output.push(child);
  });
  return output;
}

function transformJsx(ast) {
  let foundJsx = false;
  traverse(ast, {
    JSXElement(path) {
      foundJsx = true;
      const opening = path.node.openingElement;
      path.replaceWith(t.callExpression(reactMember("createElement"), [
        jsxNameToExpression(opening.name),
        buildProps(opening.attributes),
        ...buildChildren(path.node.children)
      ]));
    },
    JSXFragment(path) {
      foundJsx = true;
      path.replaceWith(t.callExpression(reactMember("createElement"), [
        reactMember("Fragment"),
        t.nullLiteral(),
        ...buildChildren(path.node.children)
      ]));
    }
  });
  return foundJsx;
}

function transformModule(id, file) {
  const source = fs.readFileSync(file, "utf8");
  const ast = parseSource(source, file.endsWith(".jsx"));
  const exported = [];
  const needsReact = transformJsx(ast);

  traverse(ast, {
    ImportDeclaration(path) {
      const sourceId = path.node.source.value;
      if (sourceId.endsWith(".css")) {
        path.remove();
        return;
      }
      const statements = [];
      const specifiers = path.node.specifiers;
      if (sourceId === "react") {
        statements.push(t.variableDeclaration("const", [
          t.variableDeclarator(t.identifier("React"), requireCall("react"))
        ]));
        const named = specifiers.filter(specifier => t.isImportSpecifier(specifier));
        if (named.length) {
          statements.push(t.variableDeclaration("const", [
            t.variableDeclarator(
              t.objectPattern(named.map(specifier => t.objectProperty(specifier.imported, specifier.local, false, specifier.imported.name === specifier.local.name))),
              t.identifier("React")
            )
          ]));
        }
        const defaults = specifiers.filter(specifier => t.isImportDefaultSpecifier(specifier));
        defaults.forEach(specifier => {
          if (specifier.local.name !== "React") {
            statements.push(t.variableDeclaration("const", [t.variableDeclarator(specifier.local, t.identifier("React"))]));
          }
        });
      } else {
        const resolved = resolveImport(id, sourceId);
        const namespace = specifiers.find(specifier => t.isImportNamespaceSpecifier(specifier));
        const defaults = specifiers.filter(specifier => t.isImportDefaultSpecifier(specifier));
        const named = specifiers.filter(specifier => t.isImportSpecifier(specifier));
        if (!specifiers.length) {
          statements.push(t.expressionStatement(requireCall(resolved)));
        } else {
          const moduleId = path.scope.generateUidIdentifier("mod");
          statements.push(t.variableDeclaration("const", [t.variableDeclarator(moduleId, requireCall(resolved))]));
          if (namespace) statements.push(t.variableDeclaration("const", [t.variableDeclarator(namespace.local, moduleId)]));
          defaults.forEach(specifier => {
            statements.push(t.variableDeclaration("const", [
              t.variableDeclarator(specifier.local, t.memberExpression(moduleId, t.identifier("default")))
            ]));
          });
          if (named.length) {
            statements.push(t.variableDeclaration("const", [
              t.variableDeclarator(
                t.objectPattern(named.map(specifier => t.objectProperty(specifier.imported, specifier.local, false, specifier.imported.name === specifier.local.name))),
                moduleId
              )
            ]));
          }
        }
      }
      path.replaceWithMultiple(statements);
    },
    ExportNamedDeclaration(path) {
      const declaration = path.node.declaration;
      const statements = [];
      if (declaration) {
        statements.push(declaration);
        if (t.isVariableDeclaration(declaration)) {
          declaration.declarations.forEach(item => {
            if (t.isIdentifier(item.id)) exported.push(item.id.name);
          });
        } else if (declaration.id) {
          exported.push(declaration.id.name);
        }
      }
      path.node.specifiers.forEach(specifier => {
        statements.push(t.expressionStatement(t.assignmentExpression(
          "=",
          t.memberExpression(t.identifier("exports"), specifier.exported),
          specifier.local
        )));
      });
      path.replaceWithMultiple(statements);
    },
    ExportDefaultDeclaration(path) {
      const declaration = path.node.declaration;
      if (t.isFunctionDeclaration(declaration) || t.isClassDeclaration(declaration)) {
        const local = declaration.id || path.scope.generateUidIdentifier("defaultExport");
        declaration.id = local;
        path.replaceWithMultiple([
          declaration,
          t.expressionStatement(t.assignmentExpression("=", t.memberExpression(t.identifier("exports"), t.identifier("default")), local))
        ]);
      } else {
        path.replaceWith(t.expressionStatement(t.assignmentExpression(
          "=",
          t.memberExpression(t.identifier("exports"), t.identifier("default")),
          declaration
        )));
      }
    }
  });

  if (needsReact && !source.includes("from \"react\"")) {
    ast.program.body.unshift(t.variableDeclaration("const", [
      t.variableDeclarator(t.identifier("React"), requireCall("react"))
    ]));
  }

  exported.forEach(name => {
    ast.program.body.push(t.expressionStatement(t.assignmentExpression(
      "=",
      t.memberExpression(t.identifier("exports"), t.identifier(name)),
      t.identifier(name)
    )));
  });

  return generate(ast, { comments: false, compact: false }).code;
}

function resolveImport(fromId, sourceId) {
  if (!sourceId.startsWith(".")) return sourceId;
  const fromDir = path.posix.dirname(fromId);
  const normalized = path.posix.normalize(path.posix.join(fromDir, sourceId));
  const resolved = normalized.startsWith(".") ? normalized : `./${normalized}`;
  if (moduleFiles[resolved]) return resolved;
  if (moduleFiles[`${resolved}.js`]) return `${resolved}.js`;
  if (moduleFiles[`${resolved}.jsx`]) return `${resolved}.jsx`;
  return resolved;
}

function moduleWrapper(code) {
  return `function(module,exports,require){\n${code}\n}`;
}

function vendorWrapper(file) {
  return moduleWrapper(fs.readFileSync(file, "utf8"));
}

function ensureDist() {
  fs.rmSync(dist, { recursive: true, force: true });
  fs.mkdirSync(path.join(dist, "assets"), { recursive: true });
}

function copyDir(from, to) {
  if (!fs.existsSync(from)) return;
  fs.mkdirSync(to, { recursive: true });
  fs.readdirSync(from, { withFileTypes: true }).forEach(entry => {
    const source = path.join(from, entry.name);
    const target = path.join(to, entry.name);
    if (entry.isDirectory()) copyDir(source, target);
    else fs.copyFileSync(source, target);
  });
}

function buildBundle() {
  const modules = {};
  Object.entries(vendorFiles).forEach(([id, file]) => {
    modules[id] = vendorWrapper(file);
  });
  Object.entries(moduleFiles).forEach(([id, file]) => {
    modules[id] = moduleWrapper(transformModule(id, file));
  });
  const body = Object.entries(modules)
    .map(([id, code]) => `${JSON.stringify(id)}:${code}`)
    .join(",\n");
  return `(() => {
const modules = {
${body}
};
const cache = {};
function require(id) {
  if (cache[id]) return cache[id].exports;
  if (!modules[id]) throw new Error("Cannot find module " + id);
  const module = { exports: {} };
  cache[id] = module;
  modules[id](module, module.exports, require);
  return module.exports;
}
require("./src/main.jsx");
})();`;
}

ensureDist();
copyDir(path.join(root, "public"), dist);
fs.copyFileSync(path.join(root, "styles.css"), path.join(dist, "assets", "styles.css"));
fs.writeFileSync(path.join(dist, "assets", "app.js"), buildBundle());
fs.writeFileSync(path.join(dist, "index.html"), `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Runevale Idle</title>
    <link rel="stylesheet" href="./assets/styles.css">
  </head>
  <body>
    <div id="root"></div>
    <script src="./assets/app.js"></script>
  </body>
</html>
`);
console.log("Sandbox build complete: dist/index.html");
