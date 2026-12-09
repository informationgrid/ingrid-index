const fs = require("fs");
const path = require("path");
const $RefParser = require("@apidevtools/json-schema-ref-parser");
const Ajv2020 = require("ajv/dist/2020");

const root = path.resolve(__dirname, "..");
const examplesDir = path.join(root, "tests");

async function main() {
  let count = 0;
  for (const schemaName of fs.readdirSync(examplesDir).sort()) {
    const schemaFile = path.join(root, "src", `${schemaName}.yaml`);
    const schema = await $RefParser.dereference(schemaFile);
    const ajv = new Ajv2020({ allErrors: true, strict: false, validateFormats: false });
    const validate = ajv.compile(schema);

    for (const [directory, expected] of [["valid", true], ["invalid", false]]) {
      const fixtureDir = path.join(examplesDir, schemaName, directory);
      if (!fs.existsSync(fixtureDir)) continue;
      for (const fixtureName of fs.readdirSync(fixtureDir).filter((name) => name.endsWith(".json")).sort()) {
        const fixturePath = path.join(fixtureDir, fixtureName);
        const instance = JSON.parse(fs.readFileSync(fixturePath, "utf8"));
        const actual = validate(instance);
        count++;
        if (actual !== expected) {
          const errors = (validate.errors || []).map((error) => `${error.instancePath || "/"}: ${error.message}`);
          throw new Error(
            `${path.relative(root, fixturePath)} should ${expected ? "validate" : "fail validation"}` +
              (errors.length ? `\n${errors.join("\n")}` : ""),
          );
        }
      }
    }
  }
  console.log(`Validated ${count} schema examples.`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});