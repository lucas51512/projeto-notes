import path from "path";
import fs from "fs";
import type { PlopTypes } from "@turbo/gen";
import { execSync } from "child_process";

interface CustomActionConfig extends PlopTypes.ActionConfig {
  command?: string;
  pattern?: string;
}

interface UpdateExportsActionConfig extends PlopTypes.ActionConfig {
  packageJsonPath?: string;
}

const setCustomCmd: PlopTypes.CustomActionFunction = (
  answers,
  config,
  plop,
) => {
  try {
    const customConfig = config as CustomActionConfig;

    if (customConfig?.pattern) {
      customConfig.command = customConfig.command?.replace(
        customConfig.pattern,
        answers[customConfig.pattern],
      );
    }

    if (customConfig?.command) {
      execSync(customConfig.command, {
        stdio: "inherit",
        cwd: plop?.getDestBasePath(),
      });
      return "Command executed successfully";
    } else {
      throw new Error("No command provided");
    }
  } catch (error) {
    throw `Failed to execute command: ${error}`;
  }
};

const setUpdateExports: PlopTypes.CustomActionFunction = (
  _answers,
  config,
  plop,
) => {
  try {
    const customConfig = config as UpdateExportsActionConfig;
    const packageJsonPath =
      customConfig.packageJsonPath ?? "packages/ui/package.json";
    const absolutePath = path.resolve(plop.getDestBasePath(), packageJsonPath);
    const packageJsonContent = fs.readFileSync(absolutePath, "utf8");
    const packageJson = JSON.parse(packageJsonContent) as {
      exports?: Record<string, string>;
    };

    if (!packageJson.exports || typeof packageJson.exports !== "object") {
      packageJson.exports = {};
    }

    const componentName = plop.renderString("{{pascalCase name}}", _answers);
    if (!componentName) {
      throw new Error("Component name is required to update exports");
    }

    const exportKey = `./${componentName}`;
    const exportValue = `./src/Components/${componentName}/index.tsx`;
    packageJson.exports[exportKey] = exportValue;

    fs.writeFileSync(
      absolutePath,
      `${JSON.stringify(packageJson, null, 2)}\n`,
      "utf8",
    );

    return `Updated exports for ${exportKey}`;
  } catch (error) {
    throw `Failed to update package exports: ${error}`;
  }
};

export default function generator(plop: PlopTypes.NodePlopAPI): void {
  plop.setActionType("cmd", setCustomCmd);
  plop.setActionType("update-exports", setUpdateExports);

  plop.setHelper("eq", (a, b) => a === b);

  plop.setHelper("base64EncodedVariants", (bankName: string) => {
    const variants = [
      bankName.toLowerCase(),
      bankName.charAt(0).toUpperCase() + bankName.slice(1).toLowerCase(),
      bankName.toUpperCase(),
    ];
    const result = `(${variants
      .map((variant) => Buffer.from(variant).toString("base64"))
      .join("|")})`;
    return result;
  });

  const componentGenerator: PlopTypes.PlopGeneratorConfig = {
    description: "Adds a new React component to the internal UI library",
    prompts: [
      {
        type: "input",
        name: "name",
        message: "What is the name of the component?",
      },
    ],
    actions: [
      {
        type: "add",
        path: "packages/ui/src/Components/{{pascalCase name}}/index.tsx",
        templateFile: "templates/components/component.hbs",
      },
      {
        type: "add",
        path: "packages/ui/src/Components/{{pascalCase name}}/index.types.ts",
        templateFile: "templates/components/component.types.ts.hbs",
      },
      {
        type: "add",
        path: "packages/ui/src/Components/{{pascalCase name}}/index.test.tsx",
        templateFile: "templates/components/component.test.tsx.hbs",
      },
      {
        type: "add",
        path: "packages/ui/src/Components/{{pascalCase name}}/index.stories.tsx",
        templateFile: "templates/components/component.stories.ts.hbs",
      },
      {
        type: "add",
        path: "packages/ui/src/Components/{{pascalCase name}}/index.mdx",
        templateFile: "templates/components/component.mdx.hbs",
      },
      {
        type: "update-exports",
        packageJsonPath: "packages/ui/package.json",
      } as UpdateExportsActionConfig,
      {
        type: "cmd",
        command: "pnpm --filter @repo/ui exec eslint . --max-warnings 0 --fix",
      } as CustomActionConfig,
    ],
  };

  plop.setGenerator("react-component", componentGenerator);

  plop.setGenerator("jest-setup", {
    description: "Sets up Jest configuration in a specified package",
    prompts: [
      {
        type: "input",
        name: "package",
        message:
          "Enter the target package path (e.g., apps/my-app or packages/my-package):",
        validate: (input: string) => {
          if (input.trim() === "") {
            return "Package path cannot be empty.";
          }

          const packagePath = path.resolve(input.trim());
          if (!fs.existsSync(packagePath)) {
            return `The specified path "${packagePath}" does not exist.`;
          }
          return true;
        },
      },
    ],
    actions: (data) => {
      const packagePath = path.resolve(data?.package);

      return [
        {
          type: "add",
          path: `${packagePath}/jest.config.ts`,
          templateFile: "templates/jest-setup/jest.config.ts.hbs",
        },
        {
          type: "add",
          path: `${packagePath}/src/setupTests.ts`,
          templateFile: "templates/jest-setup/src/setupTests.ts.hbs",
        },
        {
          type: "cmd",
          command: `pnpm pkg set scripts.test="jest --verbose" --prefix ${packagePath}`,
        },
        {
          type: "cmd",
          command: `pnpm pkg set scripts.test:coverage="jest --coverage" --prefix ${packagePath}`,
        },
        {
          type: "cmd",
          command: `pnpm pkg set scripts.test:watch="jest --watch" --prefix ${packagePath}`,
        },
      ];
    },
  });
}
